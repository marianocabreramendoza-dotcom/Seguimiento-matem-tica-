"use strict";
/* Revisiones: corrección pregunta por pregunta, refuerzos, hoja
   personalizada para imprimir/PDF y progreso individual. */

let revisionActual = null;
let alumnoElegido = null;
const refuerzoAbierto = new Set();

const revisionesDe = (anio) => REVISIONES.filter((r) => r.anio === anio);

function buscarResultado(lista, alumnoId, preguntaId) {
  return lista.find((r) => r.studentId === alumnoId && r.questionId === preguntaId);
}

function resumen(lista, alumnoId, revisiones) {
  let bien = 0, mal = 0;
  revisiones.forEach((rev) => rev.questions.forEach((q) => {
    const r = buscarResultado(lista, alumnoId, q.id);
    if (r?.correct === true) bien += 1;
    if (r?.correct === false) mal += 1;
  }));
  const respondidas = bien + mal;
  return { bien, mal, respondidas, porcentaje: respondidas ? Math.round((bien / respondidas) * 100) : 0 };
}

function resumenRevisiones(alumnoId, anio) {
  return resumen(leerRevisiones(), alumnoId, revisionesDe(anio));
}

function guardarResultados(lista) {
  try {
    localStorage.setItem(CLAVE_REVISIONES, JSON.stringify(lista));
  } catch (error) {
    avisar("El navegador no permitió guardar. Exporta un respaldo JSON ahora.", true);
  }
}

function borrarResultados(alumnoId, anio) {
  const ids = new Set(revisionesDe(anio).flatMap((r) => r.questions.map((q) => q.id)));
  guardarResultados(leerRevisiones().filter((r) => !(r.studentId === alumnoId && ids.has(r.questionId))));
}

/* Cada clic avanza: sin corregir → correcta → incorrecta → sin corregir */
function alternar(alumnoId, revision, pregunta) {
  let lista = leerRevisiones();
  const r = buscarResultado(lista, alumnoId, pregunta.id);
  if (!r) {
    lista.push({ studentId: alumnoId, exerciseId: revision.id, questionId: pregunta.id,
      correct: true, estado: "correcto", habilidad: HABILIDADES[pregunta.id] || "revision-practice", intentos: 1 });
  } else if (r.correct) {
    Object.assign(r, { correct: false, estado: "incorrecto", intentos: (r.intentos || 0) + 1 });
  } else {
    lista = lista.filter((x) => x !== r);
  }
  guardarResultados(lista);
}

function refuerzo(pregunta, revision) {
  const numero = pregunta.id.split("-").pop();
  return REFUERZOS[pregunta.id] || {
    easy: `${revision.title}, pregunta ${numero}: resuelve una versión más simple del mismo tema, mostrando cada paso.`,
    challenge: `${revision.title}, pregunta ${numero}: resuelve una variante con un paso adicional y explica el método.`
  };
}

function bloquesRefuerzo(revision, incorrectas) {
  return incorrectas.map((q) => {
    const par = refuerzo(q, revision);
    return crear("div", { className: "refuerzo" }, [
      crear("strong", { textContent: "Pregunta " + q.id.split("-").pop() }),
      crear("p", {}, [crear("b", { textContent: "Fácil: " }), par.easy]),
      crear("p", {}, [crear("b", { textContent: "Desafiante: " }), par.challenge])
    ]);
  });
}

/* Usa la impresión del navegador: permite "Guardar como PDF" y respeta
   los símbolos matemáticos (√, ², ⁿ, °). */
function imprimirHoja(alumno, revision, incorrectas) {
  $("imprimible").replaceChildren(
    crear("img", { src: "img/logo-sjf.jpg", alt: "", className: "escudo" }),
    crear("h1", { textContent: "Ejercitario personalizado · " + revision.title }),
    crear("p", { textContent: `Alumno: ${alumno.nombre} · Preguntas a corregir: ${incorrectas.length}` }),
    ...bloquesRefuerzo(revision, incorrectas)
  );
  const titulo = document.title;
  document.title = `Ejercitario ${revision.title} - ${alumno.nombre}`; // nombre sugerido del PDF
  window.addEventListener("afterprint", () => {
    $("imprimible").replaceChildren();
    document.title = titulo;
  }, { once: true });
  window.print();
}

function filaRevision(alumno, revision, lista) {
  const incorrectas = revision.questions.filter((q) => buscarResultado(lista, alumno.id, q.id)?.correct === false);
  const r = resumen(lista, alumno.id, [revision]);

  const marcas = revision.questions.map((q) => {
    const actual = buscarResultado(lista, alumno.id, q.id);
    const estado = !actual ? "sin corregir" : actual.correct ? "correcta" : "incorrecta";
    const numero = q.id.split("-").pop();
    const boton = crear("button", {
      type: "button",
      className: "marca-pregunta " + (!actual ? "" : actual.correct ? "bien" : "mal"),
      textContent: numero,
      title: `${q.text} — ${estado}`
    });
    boton.dataset.clave = alumno.id + "|" + q.id;
    boton.setAttribute("aria-label", `${alumno.nombre}, pregunta ${numero}: ${estado}`);
    boton.addEventListener("click", () => {
      alternar(alumno.id, revision, q);
      pintarCuerpo(); // actualiza el resumen del alumno en la tabla
      pintarRevisiones();
      [...document.querySelectorAll(".marca-pregunta")].find((b) => b.dataset.clave === boton.dataset.clave)?.focus();
    });
    return boton;
  });

  const acciones = [];
  if (incorrectas.length) {
    const detalle = crear("details", { open: refuerzoAbierto.has(alumno.id) }, [
      crear("summary", { textContent: `Ver refuerzo (${incorrectas.length})` }),
      ...bloquesRefuerzo(revision, incorrectas)
    ]);
    detalle.addEventListener("toggle", () =>
      detalle.open ? refuerzoAbierto.add(alumno.id) : refuerzoAbierto.delete(alumno.id));
    const imprimir = crear("button", { type: "button", textContent: "Hoja en PDF" });
    imprimir.addEventListener("click", () => imprimirHoja(alumno, revision, incorrectas));
    acciones.push(detalle, imprimir);
  } else {
    acciones.push("—");
  }

  return crear("tr", {}, [
    crear("th", { className: "col-alumno", scope: "row" }, [
      crear("span", { className: "nombre", textContent: alumno.nombre }),
      crear("span", { className: "avance-alumno",
        textContent: r.respondidas ? `${r.bien} correctas · ${r.mal} incorrectas · ${r.porcentaje}%` : "Sin corregir" })
    ]),
    crear("td", {}, [crear("div", { className: "marcas" }, marcas)]),
    crear("td", { className: "col-refuerzo" }, acciones)
  ]);
}

/* Barras: % de aciertos del alumno en cada revisión frente al promedio del curso. */
function panelProgreso(alumnos, revisiones, lista) {
  if (!alumnos.some((a) => a.id === alumnoElegido)) alumnoElegido = alumnos[0].id;
  const selector = crear("select", {}, alumnos.map((a) => new Option(a.nombre, a.id)));
  selector.value = alumnoElegido;
  selector.setAttribute("aria-label", "Alumno para ver su progreso");
  selector.addEventListener("change", () => { alumnoElegido = selector.value; pintarRevisiones(); });

  const barra = (clase, valor, texto) => crear("div", { className: "linea-barra" }, [
    crear("span", { textContent: texto }),
    crear("div", { className: "pista" }, [crear("div", { className: clase, style: `width:${valor || 0}%` })]),
    crear("span", { textContent: valor === null ? "—" : valor + "%" })
  ]);

  const filas = revisiones.map((rev) => {
    const propio = resumen(lista, alumnoElegido, [rev]);
    const curso = alumnos.map((a) => resumen(lista, a.id, [rev])).filter((r) => r.respondidas);
    const promedio = curso.length ? Math.round(curso.reduce((s, r) => s + r.porcentaje, 0) / curso.length) : null;
    return crear("div", { className: "grupo-barras" }, [
      crear("h4", { textContent: rev.title }),
      barra("propio", propio.respondidas ? propio.porcentaje : null, "Alumno"),
      barra("curso", promedio, "Curso")
    ]);
  });

  const total = resumen(lista, alumnoElegido, revisiones);
  return crear("section", { className: "progreso" }, [
    crear("h3", { textContent: "Progreso individual" }),
    selector,
    crear("p", { textContent: `Total: ${total.bien} correctas · ${total.mal} incorrectas · ${total.porcentaje}% de aciertos` }),
    ...filas
  ]);
}

function pintarRevisiones() {
  const caja = $("vista-revisiones");
  const revisiones = revisionesDe(anioActual);
  $("seccion-revisiones").hidden = !revisiones.length;
  const alumnos = [...datos.anios[anioActual]].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  if (!revisiones.length || !alumnos.length) {
    caja.replaceChildren(crear("p", { className: "vacio", textContent: !revisiones.length
      ? "" : "Agrega alumnos para corregir las revisiones." }));
    return;
  }
  const revision = revisiones.find((r) => r.id === revisionActual) || revisiones[0];
  const lista = leerRevisiones();
  const desplazamiento = caja.querySelector(".contenedor-tabla");
  const posicion = [desplazamiento?.scrollTop || 0, window.scrollY];

  const selector = crear("div", { className: "vistas" }, revisiones.map((rev) => {
    const b = crear("button", { type: "button", textContent: rev.title });
    b.setAttribute("aria-pressed", rev.id === revision.id);
    b.addEventListener("click", () => { revisionActual = rev.id; refuerzoAbierto.clear(); pintarRevisiones(); });
    return b;
  }));

  const tabla = crear("div", { className: "contenedor-tabla" }, [crear("table", {}, [
    crear("thead", {}, [crear("tr", {}, [
      crear("th", { className: "col-alumno", textContent: "Alumno" }),
      crear("th", { textContent: "Preguntas" }),
      crear("th", { textContent: "Refuerzo" })
    ])]),
    crear("tbody", {}, alumnos.map((a) => filaRevision(a, revision, lista)))
  ])]);

  caja.replaceChildren(selector,
    crear("p", { className: "leyenda", textContent: "Clic en el número: correcta (verde) → incorrecta (rojo) → sin corregir." }),
    tabla, panelProgreso(alumnos, revisiones, lista));
  tabla.scrollTop = posicion[0];
  window.scrollTo(0, posicion[1]);
}
