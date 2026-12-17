"use strict";
/* Exámenes semanales por unidad: se definen una vez los ejercicios (tema y
   puntaje máximo) y después solo se cargan los puntos de cada alumno. */

const UMBRAL_REFUERZO = 60; // % por debajo del cual un ejercicio se marca para reforzar
let examenAbierto = null;
let creando = false;

const examenesDe = (anio) => datos.examenes[anio];
const numero = (n) => n.toLocaleString("es", { maximumFractionDigits: 2 });
const fechaCorta = (f) => f.split("-").reverse().join("/");

function puntosDe(examen, alumnoId, ejercicioId) {
  const v = examen.puntos[alumnoId]?.[ejercicioId];
  return typeof v === "number" ? v : null;
}

/* El porcentaje se calcula solo sobre los ejercicios ya cargados. */
function totalAlumno(examen, alumnoId) {
  let puntos = 0, posible = 0, cargados = 0;
  examen.ejercicios.forEach((e) => {
    const p = puntosDe(examen, alumnoId, e.id);
    if (p === null) return;
    puntos += p; posible += e.max; cargados += 1;
  });
  return { puntos, cargados, completo: cargados === examen.ejercicios.length,
    porcentaje: posible ? Math.round((puntos / posible) * 100) : null };
}

/* Temas en los que el alumno queda bajo el umbral, sumando todos los exámenes del año. */
function temasFlojos(alumnoId) {
  const temas = new Map();
  examenesDe(anioActual).forEach((ex) => ex.ejercicios.forEach((e) => {
    const p = puntosDe(ex, alumnoId, e.id);
    if (p === null) return;
    const clave = simplificar(e.tema);
    const t = temas.get(clave) || { tema: e.tema, puntos: 0, max: 0 };
    t.puntos += p; t.max += e.max;
    temas.set(clave, t);
  }));
  return [...temas.values()]
    .map((t) => ({ tema: t.tema, porcentaje: Math.round((t.puntos / t.max) * 100) }))
    .filter((t) => t.porcentaje < UMBRAL_REFUERZO)
    .sort((a, b) => a.porcentaje - b.porcentaje);
}

function temasDeUnidad(unidadId) {
  const n = ESTRUCTURA[anioActual].unidades.findIndex((u) => u.id === unidadId);
  const unidad = $("programa-" + anioActual).content.querySelectorAll("details.unit")[n];
  if (!unidad) return [];
  return [...unidad.querySelectorAll(":scope > ul > li")]
    .map((li) => (li.querySelector("summary") || li).textContent.trim())
    .filter((t) => !/^(summary|review exercise)/i.test(t));
}

function formularioExamen() {
  const unidades = ESTRUCTURA[anioActual].unidades;
  const unidad = crear("select", {}, unidades.map((u, i) => new Option(`Unidad ${i + 1}: ${u.nombre}`, u.id)));
  const fecha = crear("input", { type: "date", required: true, value: hoy() });
  const sugerencias = crear("datalist", { id: "temas-unidad" });
  const sugerir = () => sugerencias.replaceChildren(...temasDeUnidad(unidad.value).map((t) => new Option(t)));
  unidad.addEventListener("change", sugerir);
  sugerir();

  const lista = crear("div", { className: "ejercicios-nuevos" });
  const agregar = () => {
    const tema = crear("input", { type: "text", placeholder: "Tema del ejercicio", required: true, maxLength: 80 });
    tema.setAttribute("list", "temas-unidad");
    const max = crear("input", { type: "number", placeholder: "Puntaje", required: true, min: "0.25", max: "100", step: "0.25" });
    const quitar = crear("button", { type: "button", textContent: "Quitar" });
    const fila = crear("div", { className: "ejercicio-nuevo" }, [tema, max, quitar]);
    quitar.addEventListener("click", () => { if (lista.children.length > 1) fila.remove(); });
    lista.append(fila);
  };
  agregar(); agregar(); agregar();

  const mas = crear("button", { type: "button", textContent: "+ Ejercicio" });
  mas.addEventListener("click", agregar);
  const cancelar = crear("button", { type: "button", textContent: "Cancelar" });
  cancelar.addEventListener("click", () => { creando = false; pintarExamenes(); });

  const form = crear("form", { className: "tarjeta" }, [
    crear("div", { className: "fila-campos" }, [unidad, fecha]), sugerencias, lista,
    crear("div", { className: "fila-campos" }, [mas,
      crear("button", { type: "submit", className: "principal", textContent: "Guardar examen" }), cancelar])
  ]);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ejercicios = [...lista.children].map((f) => {
      const [tema, max] = f.querySelectorAll("input");
      return { id: nuevoId(), tema: tema.value.trim(), max: Number(max.value) };
    });
    if (ejercicios.some((x) => !x.tema)) return avisar("Cada ejercicio necesita un tema.", true);
    const examen = { id: nuevoId(), unidad: unidad.value, fecha: fecha.value, ejercicios, puntos: {} };
    examenesDe(anioActual).push(examen);
    examenAbierto = examen.id;
    creando = false;
    $("aviso").hidden = true;
    guardar();
    pintarExamenes();
  });
  return form;
}

/* Carga rápida: una línea por alumno = número de lista (o nombre) y sus puntajes.
   Se aceptan espacios, tabulaciones o ";" y coma decimal. "-" deja sin cargar. */
function cargarTexto(examen, alumnos, texto) {
  const n = examen.ejercicios.length;
  const errores = [];
  const pendientes = [];
  let cargados = 0;
  texto.split(/\r?\n/).forEach((linea, i) => {
    if (!linea.trim()) return;
    const fallar = (motivo) => { errores.push(`Línea ${i + 1}: ${motivo}`); pendientes.push(linea); };
    const partes = linea.trim().split(/[\s;]+/);
    if (partes.length < n + 1) return fallar(`faltan datos (número y ${n} puntajes).`);
    const quien = simplificar(partes.slice(0, -n).join(" ").replace(/[:.)]+$/, ""));
    let hallados;
    if (/^\d+$/.test(quien)) hallados = alumnos[Number(quien) - 1] ? [alumnos[Number(quien) - 1]] : [];
    else {
      hallados = alumnos.filter((a) => simplificar(a.nombre) === quien);
      if (!hallados.length) hallados = alumnos.filter((a) => simplificar(a.nombre).includes(quien));
    }
    if (hallados.length !== 1) return fallar(hallados.length ? "hay varios alumnos con ese nombre." : "no encuentro al alumno.");
    const valores = partes.slice(-n).map((v) => (v === "-" ? null : Number(v.replace(",", "."))));
    const mal = valores.findIndex((v, k) => v !== null && !(v >= 0 && v <= examen.ejercicios[k].max));
    if (mal >= 0) return fallar(`puntaje no válido en el ejercicio ${mal + 1}.`);
    const registro = examen.puntos[hallados[0].id] || (examen.puntos[hallados[0].id] = {});
    valores.forEach((v, k) => { if (v !== null) registro[examen.ejercicios[k].id] = v; });
    cargados += 1;
  });
  return { cargados, errores, pendientes };
}

function cargaRapida(examen, alumnos) {
  const ejemplo = (k) => `${k} ` + examen.ejercicios.map((e) => numero(e.max)).join(" ");
  const campo = crear("textarea", { rows: 6, placeholder: `${ejemplo(1)}\n${ejemplo(2)}` });
  campo.setAttribute("aria-label", "Puntajes para carga rápida");
  const boton = crear("button", { type: "button", className: "principal", textContent: "Cargar puntajes" });
  boton.addEventListener("click", () => {
    const r = cargarTexto(examen, alumnos, campo.value);
    guardar();
    pintarExamenes();
    const caja = $("vista-examenes").querySelector(".carga-rapida");
    caja.querySelector("textarea").value = r.pendientes.join("\n"); // quedan solo las líneas con error
    caja.open = r.errores.length > 0;
    avisar(`Se cargaron ${r.cargados} alumno(s). ${r.errores.join(" ")}`, r.errores.length > 0);
  });
  return crear("details", { className: "carga-rapida tarjeta" }, [
    crear("summary", { textContent: "Carga rápida" }),
    crear("p", { textContent: `Una línea por alumno: número de lista y ${examen.ejercicios.length} puntajes, separados por espacios.` }),
    campo, boton
  ]);
}

function grillaExamen(examen, alumnos) {
  const celdasPromedio = examen.ejercicios.map(() => crear("td"));
  const actualizarPromedios = () => examen.ejercicios.forEach((e, i) => {
    const valores = alumnos.map((a) => puntosDe(examen, a.id, e.id)).filter((v) => v !== null);
    const pct = valores.length ? Math.round((valores.reduce((s, v) => s + v, 0) / (valores.length * e.max)) * 100) : null;
    celdasPromedio[i].textContent = pct === null ? "—" : pct + "%";
    celdasPromedio[i].className = pct !== null && pct < UMBRAL_REFUERZO ? "bajo" : "";
  });

  const filas = alumnos.map((alumno, fila) => {
    const total = crear("td", { className: "total" });
    const flojos = crear("td", { className: "temas-flojos" });
    const actualizar = () => {
      const t = totalAlumno(examen, alumno.id);
      total.textContent = t.porcentaje === null ? "—"
        : `${numero(t.puntos)} · ${t.porcentaje}%${t.completo ? "" : " (incompleto)"}`;
      flojos.textContent = temasFlojos(alumno.id).map((x) => `${x.tema} (${x.porcentaje}%)`).join(", ") || "—";
    };
    const celdas = examen.ejercicios.map((ej, columna) => {
      const actual = puntosDe(examen, alumno.id, ej.id);
      const campo = crear("input", { type: "number", className: "puntos", min: "0", max: String(ej.max), step: "0.25", value: actual === null ? "" : actual });
      campo.dataset.columna = columna;
      campo.dataset.fila = fila;
      campo.setAttribute("aria-label", `${alumno.nombre}, ejercicio ${columna + 1}: ${ej.tema}`);
      const marcar = () => {
        const p = puntosDe(examen, alumno.id, ej.id);
        campo.classList.toggle("bajo", p !== null && (p / ej.max) * 100 < UMBRAL_REFUERZO);
      };
      marcar();
      campo.addEventListener("change", () => {
        const valor = campo.value === "" ? null : Number(campo.value);
        if (campo.validity.badInput || (valor !== null && !(valor >= 0 && valor <= ej.max))) {
          avisar(`El puntaje del ejercicio ${columna + 1} va de 0 a ${numero(ej.max)}.`, true);
          campo.value = puntosDe(examen, alumno.id, ej.id) ?? "";
          return;
        }
        $("aviso").hidden = true;
        const registroAlumno = examen.puntos[alumno.id] || (examen.puntos[alumno.id] = {});
        if (valor === null) delete registroAlumno[ej.id]; else registroAlumno[ej.id] = valor;
        guardar(); marcar(); actualizar(); actualizarPromedios();
      });
      // Enter baja al siguiente alumno en el mismo ejercicio
      campo.addEventListener("keydown", (e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        campo.closest("tbody").querySelector(`[data-fila="${fila + 1}"][data-columna="${columna}"]`)?.focus();
      });
      return crear("td", {}, [campo]);
    });
    actualizar();
    return crear("tr", {}, [crear("th", { className: "col-alumno", scope: "row" }, [
      crear("span", { className: "nombre", textContent: `${fila + 1}. ${alumno.nombre}` })]), ...celdas, total, flojos]);
  });
  actualizarPromedios();

  const posible = examen.ejercicios.reduce((s, e) => s + e.max, 0);
  return crear("div", { className: "contenedor-tabla" }, [crear("table", {}, [
    crear("thead", {}, [crear("tr", {}, [
      crear("th", { className: "col-alumno", textContent: "Alumno" }),
      ...examen.ejercicios.map((e, i) => crear("th", {}, [
        crear("small", { textContent: `Ej. ${i + 1} · de ${numero(e.max)}` }), e.tema])),
      crear("th", {}, [crear("small", { textContent: "de " + numero(posible) }), "Total"]),
      crear("th", { textContent: "A reforzar (todo el año)" })
    ])]),
    crear("tbody", {}, filas),
    crear("tfoot", {}, [crear("tr", {}, [
      crear("th", { className: "col-alumno", textContent: "Promedio del curso" }),
      ...celdasPromedio, crear("td"), crear("td")])])
  ])]);
}

function pintarExamenes() {
  const caja = $("vista-examenes");
  const alumnos = [...datos.anios[anioActual]].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  const unidades = ESTRUCTURA[anioActual].unidades;
  const orden = (ex) => unidades.findIndex((u) => u.id === ex.unidad);
  const examenes = [...examenesDe(anioActual)].sort((a, b) => orden(a) - orden(b) || a.fecha.localeCompare(b.fecha));

  if (creando) return caja.replaceChildren(formularioExamen());

  const nuevo = crear("button", { type: "button", className: "principal", textContent: "Nuevo examen" });
  nuevo.addEventListener("click", () => { creando = true; pintarExamenes(); });
  const barra = crear("div", { className: "fila-campos" }, [nuevo]);
  if (!examenes.length) {
    return caja.replaceChildren(barra, crear("p", { className: "vacio", textContent: "Todavía no hay exámenes en este año." }));
  }

  const examen = examenes.find((e) => e.id === examenAbierto) || examenes[examenes.length - 1];
  examenAbierto = examen.id;
  const selector = crear("select", {}, examenes.map((e) =>
    new Option(`Unidad ${orden(e) + 1}: ${unidades[orden(e)]?.nombre || "(sin unidad)"} · ${fechaCorta(e.fecha)}`, e.id)));
  selector.value = examen.id;
  selector.setAttribute("aria-label", "Examen");
  selector.addEventListener("change", () => { examenAbierto = selector.value; pintarExamenes(); });
  const borrar = crear("button", { type: "button", textContent: "Eliminar examen" });
  borrar.addEventListener("click", () => {
    if (!confirm("¿Eliminar este examen y todos sus puntajes?")) return;
    datos.examenes[anioActual] = examenesDe(anioActual).filter((e) => e.id !== examen.id);
    guardar();
    pintarExamenes();
  });
  barra.append(selector, borrar);
  if (!alumnos.length) {
    return caja.replaceChildren(barra, crear("p", { className: "vacio", textContent: "Agrega alumnos para cargar puntajes." }));
  }
  caja.replaceChildren(barra, cargaRapida(examen, alumnos), grillaExamen(examen, alumnos));
}
