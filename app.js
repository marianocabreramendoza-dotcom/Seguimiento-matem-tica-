"use strict";

/* ==================================================================
   ESTRUCTURA ACADÉMICA  —  EDITA AQUÍ LOS LIBROS Y LAS UNIDADES
   ------------------------------------------------------------------
   - Cambia libremente "libro" y "nombre".
   - NO cambies el "id" de una unidad que ya tiene datos: las
     calificaciones se guardan asociadas a ese id.
   - Para agregar una unidad, usa un id nuevo (por ejemplo "c20").
     Puedes agregarla en cualquier posición de la lista.
   - Si quitas una unidad, deja de mostrarse (no reutilices su id).
   ================================================================== */
const ESTRUCTURA = {
  "1": {
    etiqueta: "1.º Año",
    libro: "New Syllabus Mathematics 1",
    unidades: [
      { id: "c1", nombre: "Primes, Highest Common Factor and Lowest Common Multiple" },
      { id: "c2", nombre: "Integers, Rational Numbers and Real Numbers" },
      { id: "c3", nombre: "Approximation and Estimation" },
      { id: "c4", nombre: "Basic Algebra and Algebraic Manipulation" },
      { id: "c5", nombre: "Linear Equations and Simple Inequalities" },
      { id: "c6", nombre: "Functions and Linear Graphs" },
      { id: "c7", nombre: "Number Patterns" },
      { id: "c8", nombre: "Percentage" },
      { id: "c9", nombre: "Ratio, Rate and Speed" },
      { id: "c10", nombre: "Basic Geometry" },
      { id: "c11", nombre: "Triangles, Quadrilaterals and Polygons" },
      { id: "c12", nombre: "Geometrical Constructions" },
      { id: "c13", nombre: "Perimeter and Area of Plane Figures" },
      { id: "c14", nombre: "Volume and Surface Area of Prisms and Cylinders" },
      { id: "c15", nombre: "Statistical Data Handling" }
    ]
  },
  "2": {
    etiqueta: "2.º Año",
    libro: "New Syllabus Mathematics 2",
    unidades: [
      { id: "c1", nombre: "Direct and Inverse Proportions" },
      { id: "c2", nombre: "Linear Graphs and Simultaneous Linear Equations" },
      { id: "c3", nombre: "Expansion and Factorisation of Quadratic Expressions" },
      { id: "c4", nombre: "Further Expansion and Factorisation of Algebraic Expressions" },
      { id: "c5", nombre: "Quadratic Equations and Graphs" },
      { id: "c6", nombre: "Algebraic Fractions and Formulae" },
      { id: "c7", nombre: "Congruence and Similarity" },
      { id: "c8", nombre: "Pythagoras' Theorem" },
      { id: "c9", nombre: "Trigonometric Ratios" },
      { id: "c10", nombre: "Volume and Surface Area of Pyramids, Cones and Spheres" },
      { id: "c11", nombre: "Probability of Single Events" },
      { id: "c12", nombre: "Statistical Diagrams" },
      { id: "c13", nombre: "Averages of Statistical Data" }
    ]
  },
  "3": {
    etiqueta: "3.º Año",
    libro: "New Syllabus Mathematics 3",
    unidades: [
      { id: "c1", nombre: "Quadratic Equations and Functions" },
      { id: "c2", nombre: "Linear Inequalities" },
      { id: "c3", nombre: "Indices and Standard Form" },
      { id: "c4", nombre: "Coordinate Geometry" },
      { id: "c5", nombre: "Graphs of Functions and Graphical Solution" },
      { id: "c6", nombre: "Further Trigonometry" },
      { id: "c7", nombre: "Applications of Trigonometry" },
      { id: "c8", nombre: "Arc Length, Area of Sector and Radian Measure" },
      { id: "c9", nombre: "Congruence and Similarity Tests" },
      { id: "c10", nombre: "Area and Volume of Similar Figures and Solids" },
      { id: "c11", nombre: "Geometrical Properties of Circles" }
    ]
  },
  "4": {
    etiqueta: "4.º Año",
    libro: "New Syllabus Mathematics 4",
    unidades: [
      { id: "c1", nombre: "Sets" },
      { id: "c2", nombre: "Probability of Combined Events" },
      { id: "c3", nombre: "Statistical Data Analysis" },
      { id: "c4", nombre: "Matrices" },
      { id: "c5", nombre: "Vectors" },
      { id: "c6", nombre: "Revision: Numbers and Algebra" },
      { id: "c7", nombre: "Revision: Geometry and Measurement" },
      { id: "c8", nombre: "Revision: Probability and Statistics" }
    ]
  },
  "5": {
    etiqueta: "5.º Año",
    libro: "New Syllabus Additional Mathematics",
    unidades: [
      { id: "c1", nombre: "Simultaneous Equations, Polynomials and Partial Fractions" },
      { id: "c2", nombre: "Quadratic Equations, Inequalities and Modulus Functions" },
      { id: "c3", nombre: "Binomial Theorem" },
      { id: "c4", nombre: "Indices, Surds and Logarithms" },
      { id: "c5", nombre: "Coordinate Geometry" },
      { id: "c6", nombre: "Further Coordinate Geometry" },
      { id: "c7", nombre: "Linear Law ★" },
      { id: "c8", nombre: "Trigonometric Functions and Equations" },
      { id: "c9", nombre: "Trigonometric Identities and Formulae" },
      { id: "c10", nombre: "Proofs in Plane Geometry ★" },
      { id: "c11", nombre: "Differentiation and its Applications" },
      { id: "c12", nombre: "Further Applications of Differentiation" },
      { id: "c13", nombre: "Differentiation of Trigonometric, Logarithmic & Exponential Functions and their Applications ★" },
      { id: "c14", nombre: "Integration" },
      { id: "c15", nombre: "Applications of Integration" },
      { id: "c16", nombre: "Kinematics ★" }
    ]
  }
};

/* Alumnos iniciales por año (solo códigos, no nombres). Se cargan una vez
   por navegador. Para agregar otro año, añade su lista aquí. */
const ALUMNOS_INICIALES = {
  "4": ["ALG", "BSC", "CMP", "CRB", "DZC", "EWR", "GSM", "LNS", "LLR", "MNS", "MLL", "MNZ", "NGR", "NCS", "PLL", "RVT", "SNC", "SRE", "SPK", "VND", "WRN"]
};

/* Estados posibles. El clic en una celda avanza en este orden. */
const ESTADOS = [
  { id: "no",       nombre: "No iniciado" },
  { id: "proceso",  nombre: "En proceso" },
  { id: "aprobado", nombre: "Aprobado" },
  { id: "tutoria",  nombre: "Requiere tutoría" }
];

/* ==================================================================
   DATOS Y PERSISTENCIA
   ================================================================== */
const CLAVE = "seguimiento-matematica-v1";
const CLAVE_REVISIONES = "year4-student-results"; // puntajes de Revision 6A-6D
const $ = (id) => document.getElementById(id);
const esObjeto = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
const nombreEstado = (id) => ESTADOS.find((e) => e.id === id).nombre;

function datosVacios() {
  const anios = {};
  Object.keys(ESTRUCTURA).forEach((a) => { anios[a] = []; });
  const examenes = {};
  Object.keys(ESTRUCTURA).forEach((a) => { examenes[a] = []; });
  return { version: 1, anios, examenes, fijas: {} };
}

function nuevoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function notaValida(v) {
  return typeof v === "number" && v >= 1 && v <= 10;
}

/* Valida y limpia datos leídos del navegador o de un archivo importado. */
function normalizar(crudo) {
  if (!esObjeto(crudo) || crudo.version !== 1 || !esObjeto(crudo.anios)) {
    throw new Error("El archivo no es un respaldo de esta aplicación.");
  }
  const limpio = datosVacios();
  Object.keys(limpio.anios).forEach((anio) => {
    const lista = crudo.anios[anio] === undefined ? [] : crudo.anios[anio];
    if (!Array.isArray(lista)) throw new Error("Lista de alumnos no válida.");
    limpio.anios[anio] = lista.map((al) => {
      if (!esObjeto(al) || typeof al.nombre !== "string" || !al.nombre.trim()) {
        throw new Error("Hay un alumno sin nombre válido.");
      }
      const unidades = {};
      Object.entries(esObjeto(al.unidades) ? al.unidades : {}).forEach(([uid, u]) => {
        if (!esObjeto(u)) return;
        unidades[uid] = {
          estado: ESTADOS.some((e) => e.id === u.estado) ? u.estado : "no",
          nota: notaValida(u.nota) ? u.nota : null
        };
      });
      return {
        id: typeof al.id === "string" && al.id ? al.id : nuevoId(),
        nombre: al.nombre.trim(),
        obs: typeof al.obs === "string" ? al.obs : "",
        unidades
      };
    });
  });
  Object.keys(limpio.anios).forEach((anio) => { limpio.fijas[anio] = crudo.fijas?.[anio] === true; });
  Object.keys(limpio.examenes).forEach((anio) => {
    const lista = crudo.examenes?.[anio]; // los respaldos anteriores no lo tienen
    if (!Array.isArray(lista)) return;
    limpio.examenes[anio] = lista.filter((ex) => esObjeto(ex) && typeof ex.id === "string" &&
      typeof ex.fecha === "string" && Array.isArray(ex.ejercicios)).map((ex) => ({
      id: ex.id,
      unidad: String(ex.unidad),
      fecha: ex.fecha,
      ejercicios: ex.ejercicios.filter((e) => esObjeto(e) && typeof e.id === "string" &&
        typeof e.tema === "string" && e.max > 0).map((e) => ({ id: e.id, tema: e.tema, max: Number(e.max) })),
      puntos: esObjeto(ex.puntos) ? ex.puntos : {}
    }));
  });
  return limpio;
}

function cargar() {
  let texto = null;
  try {
    texto = localStorage.getItem(CLAVE);
    return texto ? normalizar(JSON.parse(texto)) : datosVacios();
  } catch (error) {
    // Si lo guardado está dañado, se conserva una copia antes de empezar de cero.
    if (texto) {
      try { localStorage.setItem(CLAVE + "-danado", texto); } catch (e) { /* sin espacio */ }
    }
    avisar("No se pudieron leer los datos guardados. Importa tu último respaldo.", true);
    return datosVacios();
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch (error) {
    avisar("El navegador no permitió guardar. Exporta un respaldo JSON ahora.", true);
  }
}

let temporizador;
function avisar(mensaje, esError) {
  const caja = $("aviso");
  caja.textContent = mensaje;
  caja.classList.toggle("error", Boolean(esError));
  caja.hidden = false;
  clearTimeout(temporizador);
  if (!esError) temporizador = setTimeout(() => { caja.hidden = true; }, 4000);
}

/* Vaciado solicitado el 17/12/2026: borra una sola vez los alumnos de todos
   los años y sus resultados. Se guarda una copia por si hiciera falta. */
function vaciarUnaVez() {
  const marca = CLAVE + "-vaciado-2026-12-17";
  const claves = [CLAVE, "year4-student-results", "student-rosters-v1"];
  try {
    if (localStorage.getItem(marca)) return;
    claves.forEach((c) => {
      const valor = localStorage.getItem(c);
      if (valor) localStorage.setItem(c + "-copia-antes-de-vaciar", valor);
      localStorage.removeItem(c);
    });
    localStorage.setItem(marca, "1");
  } catch (error) {
    /* sin acceso al almacenamiento: no hay datos que borrar */
  }
}

vaciarUnaVez();
let datos = cargar();
let anioActual = "1";

/* Devuelve el registro de una unidad sin modificar al alumno. */
function registro(alumno, uid) {
  return alumno.unidades[uid] || { estado: "no", nota: null };
}

function editarRegistro(alumno, uid) {
  if (!alumno.unidades[uid]) alumno.unidades[uid] = { estado: "no", nota: null };
  return alumno.unidades[uid];
}

function aprobadas(alumno, anio) {
  return ESTRUCTURA[anio].unidades.filter((u) => registro(alumno, u.id).estado === "aprobado").length;
}

function tieneEstado(alumno, anio, estado) {
  return ESTRUCTURA[anio].unidades.some((u) => registro(alumno, u.id).estado === estado);
}

/* Suma alumnos a los actuales sin borrar ni repetir ninguno. */
function agregarSinRepetir(anio, alumnos) {
  let agregados = 0;
  alumnos.forEach((al) => {
    const existe = datos.anios[anio].some((a) =>
      a.id === al.id || simplificar(a.nombre) === simplificar(al.nombre));
    if (!existe) { datos.anios[anio].push(al); agregados += 1; }
  });
  return agregados;
}

function leerRevisiones() {
  try {
    const lista = JSON.parse(localStorage.getItem(CLAVE_REVISIONES) || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch (error) {
    return [];
  }
}

/* ==================================================================
   INTERFAZ
   ================================================================== */
function crear(etiqueta, props = {}, hijos = []) {
  const el = Object.assign(document.createElement(etiqueta), props);
  el.append(...hijos);
  return el;
}

/* Métricas: avance = unidades aprobadas / (alumnos × unidades).
   "Requieren apoyo" = alumnos con al menos una unidad en tutoría. */
function pintarMetricas() {
  const alumnos = datos.anios[anioActual];
  const unidades = ESTRUCTURA[anioActual].unidades;
  const total = alumnos.length * unidades.length;
  const hechas = alumnos.reduce((s, al) => s + aprobadas(al, anioActual), 0);
  const avance = total ? Math.round((hechas / total) * 100) : 0;
  const apoyo = alumnos.filter((al) => tieneEstado(al, anioActual, "tutoria")).length;
  const notas = alumnos.flatMap((al) =>
    unidades.map((u) => registro(al, u.id).nota).filter((n) => n !== null));

  $("m-avance").textContent = avance + "%";
  $("m-barra").style.width = avance + "%";
  $("m-alumnos").textContent = alumnos.length;
  $("m-apoyo").textContent = apoyo;
  $("caja-apoyo").classList.toggle("alerta", apoyo > 0);
  $("m-promedio").textContent = notas.length
    ? (notas.reduce((a, b) => a + b, 0) / notas.length).toLocaleString("es", { maximumFractionDigits: 1 })
    : "—";
}

function textoAvance(alumno) {
  const revision = resumenRevisiones(alumno.id, anioActual);
  const extra = revision.respondidas
    ? ` · Revisiones ${revision.porcentaje}% (${revision.mal} por corregir)` : "";
  return `${aprobadas(alumno, anioActual)} de ${ESTRUCTURA[anioActual].unidades.length} aprobadas` + extra;
}

function celdaUnidad(alumno, unidad, etiquetaAvance) {
  const actual = registro(alumno, unidad.id);
  const boton = crear("button", { type: "button" });
  const pintarBoton = (estado) => {
    boton.className = "estado " + estado;
    boton.textContent = nombreEstado(estado);
    boton.setAttribute("aria-label", `${alumno.nombre}, ${unidad.nombre}: ${nombreEstado(estado)}. Cambiar estado`);
  };
  pintarBoton(actual.estado);

  boton.addEventListener("click", () => {
    const r = editarRegistro(alumno, unidad.id);
    const i = ESTADOS.findIndex((e) => e.id === r.estado);
    r.estado = ESTADOS[(i + 1) % ESTADOS.length].id;
    pintarBoton(r.estado);
    etiquetaAvance.textContent = textoAvance(alumno);
    guardar();
    pintarMetricas();
  });

  const nota = crear("input", {
    type: "number", className: "nota", min: "1", max: "10", step: "0.5",
    placeholder: "Nota", inputMode: "decimal",
    value: actual.nota === null ? "" : actual.nota
  });
  nota.setAttribute("aria-label", `Calificación de ${alumno.nombre} en ${unidad.nombre}`);
  nota.addEventListener("change", () => {
    const r = editarRegistro(alumno, unidad.id);
    const valor = nota.value === "" ? null : Number(nota.value);
    if (nota.validity.badInput || (valor !== null && !notaValida(valor))) {
      avisar("La calificación debe estar entre 1 y 10.", true);
      nota.value = r.nota === null ? "" : r.nota;
      return;
    }
    $("aviso").hidden = true;
    r.nota = valor;
    guardar();
    pintarMetricas();
  });

  return crear("td", {}, [boton, nota]);
}

function fila(alumno) {
  const avance = crear("span", { className: "avance-alumno", textContent: textoAvance(alumno) });
  const eliminar = crear("button", { type: "button", className: "eliminar", textContent: "Eliminar" });
  eliminar.setAttribute("aria-label", "Eliminar a " + alumno.nombre);
  eliminar.addEventListener("click", () => {
    if (!confirm(`¿Eliminar a ${alumno.nombre} y todos sus registros?`)) return;
    datos.anios[anioActual] = datos.anios[anioActual].filter((a) => a.id !== alumno.id);
    borrarResultados(alumno.id, anioActual);
    datos.examenes[anioActual].forEach((ex) => { delete ex.puntos[alumno.id]; });
    guardar();
    pintar();
  });

  const encabezado = crear("th", { className: "col-alumno", scope: "row" }, [
    crear("span", { className: "nombre", textContent: alumno.nombre }), avance, ...(datos.fijas[anioActual] ? [] : [eliminar])
  ]);

  const obs = crear("textarea", { value: alumno.obs, placeholder: "Observaciones…", maxLength: 500 });
  obs.setAttribute("aria-label", "Observaciones de " + alumno.nombre);
  obs.addEventListener("input", () => { alumno.obs = obs.value; guardar(); });

  return crear("tr", {}, [
    encabezado,
    ...ESTRUCTURA[anioActual].unidades.map((u) => celdaUnidad(alumno, u, avance)),
    crear("td", { className: "col-obs" }, [obs])
  ]);
}

/* Busca sin distinguir mayúsculas ni tildes ("jose" encuentra "José"). */
function simplificar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function pintarCuerpo() {
  const buscado = simplificar($("buscar").value.trim());
  const estado = $("filtro").value;
  const todos = datos.anios[anioActual];
  const visibles = todos
    .filter((al) => simplificar(al.nombre).includes(buscado))
    .filter((al) => !estado || tieneEstado(al, anioActual, estado))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  $("cuerpo").replaceChildren(...visibles.map(fila));
  $("vacio").hidden = visibles.length > 0;
  $("vacio").textContent = todos.length
    ? "Ningún alumno coincide con la búsqueda o el filtro."
    : "Todavía no hay alumnos en este año. Agrega el primero arriba.";
}

function pintar() {
  const info = ESTRUCTURA[anioActual];
  $("libro").textContent = `${info.etiqueta} · ${info.libro}`;

  document.querySelectorAll("#pestanas button").forEach((b) => {
    const activa = b.dataset.anio === anioActual;
    b.setAttribute("aria-selected", activa);
    b.tabIndex = activa ? 0 : -1;
  });

  $("encabezado").replaceChildren(crear("tr", {}, [
    crear("th", { className: "col-alumno", textContent: "Alumno", scope: "col" }),
    ...info.unidades.map((u, i) => crear("th", { scope: "col" }, [
      crear("small", { textContent: "Unidad " + (i + 1) }), u.nombre
    ])),
    crear("th", { className: "col-obs", textContent: "Observaciones", scope: "col" })
  ]));

  const fija = Boolean(datos.fijas[anioActual]);
  $("form-alumno").hidden = fija;
  $("fijar").textContent = fija ? "Editar lista" : "Fijar lista";
  $("fijar").hidden = !datos.anios[anioActual].length;

  pintarCuerpo();
  pintarMetricas();
  pintarExamenes();
  pintarRevisiones();
  pintarPrograma();
}

/* ==================================================================
   EXPORTAR / IMPORTAR
   ================================================================== */
function descargar(nombre, contenido, tipo) {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  const enlace = crear("a", { href: url, download: nombre });
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function hoy() {
  const d = new Date();
  const dos = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

/* CSV separado por ";" (el que espera Excel en configuración regional en español).
   Una fila por alumno y unidad. */
function generarCSV() {
  const celda = (v) => {
    let t = String(v);
    if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; // evita que Excel lo ejecute como fórmula
    return `"${t.replace(/"/g, '""')}"`;
  };
  const filas = [["Año", "Libro", "Alumno", "Unidad N.º", "Unidad", "Estado", "Calificación", "Observaciones del alumno"]];
  Object.entries(ESTRUCTURA).forEach(([anio, info]) => {
    datos.anios[anio].forEach((al) => {
      info.unidades.forEach((u, i) => {
        const r = registro(al, u.id);
        filas.push([info.etiqueta, info.libro, al.nombre, i + 1, u.nombre, nombreEstado(r.estado),
          r.nota === null ? "" : String(r.nota).replace(".", ","), al.obs]);
      });
    });
  });
  return "\ufeff" + filas.map((f) => f.map(celda).join(";")).join("\r\n");
}

async function importar(archivo) {
  try {
    const crudo = JSON.parse(await archivo.text());
    const nuevos = normalizar(crudo);
    // Un archivo marcado como "soloLista" agrega alumnos sin reemplazar nada.
    if (crudo.soloLista) {
      const total = Object.keys(nuevos.anios).reduce((s, a) => s + agregarSinRepetir(a, nuevos.anios[a]), 0);
      guardar();
      pintar();
      avisar(`Se agregaron ${total} alumno(s).`);
      return;
    }
    const contar = (d) => Object.values(d.anios).reduce((s, l) => s + l.length, 0);
    if (!confirm(`El respaldo tiene ${contar(nuevos)} alumno(s). Reemplazará los ${contar(datos)} actuales. ¿Continuar?`)) return;
    datos = nuevos;
    if (Array.isArray(crudo.revisiones)) {
      localStorage.setItem(CLAVE_REVISIONES, JSON.stringify(crudo.revisiones));
    }
    $("aviso").hidden = true;
    guardar();
    pintar();
    avisar("Datos importados correctamente.");
  } catch (error) {
    const motivo = error instanceof SyntaxError ? "El archivo no es un JSON válido." : error.message;
    avisar("No se pudo importar. " + motivo, true);
  }
}

/* ==================================================================
   INICIO
   ================================================================== */
function iniciar() {
  const claves = Object.keys(ESTRUCTURA);
  claves.forEach((anio) => {
    const b = crear("button", { type: "button", textContent: ESTRUCTURA[anio].etiqueta });
    b.dataset.anio = anio;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "panel");
    b.addEventListener("click", () => {
      anioActual = anio;
      examenAbierto = null;
      creando = false;
      $("buscar").value = "";
      $("filtro").value = "";
      pintar();
    });
    $("pestanas").append(b);
  });

  $("pestanas").addEventListener("keydown", (e) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    const i = (claves.indexOf(anioActual) + paso + claves.length) % claves.length;
    const boton = $("pestanas").children[i];
    boton.click();
    boton.focus();
  });

  $("filtro").append(new Option("Todos los estados", ""),
    ...ESTADOS.map((e) => new Option("Con unidades: " + e.nombre, e.id)));
  $("leyenda").append("Clic en el estado para cambiarlo: ",
    ...ESTADOS.map((e) => crear("span", { className: "estado-" + e.id, textContent: e.nombre })));

  $("form-alumno").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("nuevo").value.trim().replace(/\s+/g, " ");
    if (!nombre) return;
    const repetido = datos.anios[anioActual].some((a) => simplificar(a.nombre) === simplificar(nombre));
    if (repetido && !confirm(`Ya existe "${nombre}" en este año. ¿Agregar de todos modos?`)) return;
    datos.anios[anioActual].push({ id: nuevoId(), nombre, obs: "", unidades: {} });
    guardar();
    $("nuevo").value = "";
    $("buscar").value = "";
    $("filtro").value = "";
    pintar();
    $("nuevo").focus();
  });

  iniciarPrograma();

  // Pegar una lista (un alumno por línea) los agrega todos juntos
  $("nuevo").addEventListener("paste", (e) => {
    const lineas = e.clipboardData.getData("text").split(/\r?\n/)
      .map((l) => l.trim().replace(/\s+/g, " ")).filter(Boolean);
    if (lineas.length < 2) return;
    e.preventDefault();
    if (!confirm(`¿Agregar ${lineas.length} alumnos a ${ESTRUCTURA[anioActual].etiqueta}?`)) return;
    const total = agregarSinRepetir(anioActual,
      lineas.map((nombre) => ({ id: nuevoId(), nombre: nombre.slice(0, 80), obs: "", unidades: {} })));
    guardar();
    pintar();
    avisar(`Se agregaron ${total} alumno(s).`);
  });

  $("fijar").addEventListener("click", () => {
    const fija = Boolean(datos.fijas[anioActual]);
    if (fija && !confirm("¿Desbloquear la lista para agregar o eliminar alumnos?")) return;
    datos.fijas[anioActual] = !fija;
    guardar();
    pintar();
  });

  $("buscar").addEventListener("input", pintarCuerpo);
  $("filtro").addEventListener("change", pintarCuerpo);

  $("btn-json").addEventListener("click", () =>
    descargar(`matematica-respaldo-${hoy()}.json`, JSON.stringify({ ...datos, revisiones: leerRevisiones() }, null, 2), "application/json"));
  $("btn-csv").addEventListener("click", () =>
    descargar(`matematica-${hoy()}.csv`, generarCSV(), "text/csv;charset=utf-8"));
  $("btn-importar").addEventListener("click", () => $("archivo").click());
  $("archivo").addEventListener("change", () => {
    const archivo = $("archivo").files[0];
    $("archivo").value = ""; // permite volver a elegir el mismo archivo
    if (archivo) importar(archivo);
  });

  // Si la página está abierta en dos pestañas, evita que una pise los cambios de la otra.
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE && e.key !== CLAVE_REVISIONES) return;
    datos = cargar();
    pintar();
  });

  cargarAlumnosIniciales();
  pintar();
}

function cargarAlumnosIniciales() {
  const marca = CLAVE + "-iniciales-v1";
  try {
    if (localStorage.getItem(marca)) return;
    Object.entries(ALUMNOS_INICIALES).forEach(([anio, codigos]) => {
      agregarSinRepetir(anio, codigos.map((c) => ({ id: "ini-" + anio + "-" + c, nombre: c, obs: "", unidades: {} })));
      datos.fijas[anio] = true;
    });
    guardar();
    localStorage.setItem(marca, "1");
  } catch (error) { /* sin almacenamiento: se pueden importar a mano */ }
}

document.addEventListener("DOMContentLoaded", iniciar);
