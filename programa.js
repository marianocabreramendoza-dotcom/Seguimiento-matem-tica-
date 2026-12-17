"use strict";
/* Programa de cada año: capítulos, temas y ejemplos resueltos.
   El contenido está en las etiquetas <template id="programa-N"> de index.html. */

function pintarPrograma() {
  const caja = $("programa");
  if (caja.dataset.anio === anioActual) return; // conserva lo que estaba abierto
  caja.dataset.anio = anioActual;
  caja.replaceChildren($("programa-" + anioActual).content.cloneNode(true));
}

function iniciarPrograma() {
  const indice = [];
  Object.keys(ESTRUCTURA).forEach((anio) => {
    $("programa-" + anio).content.querySelectorAll("details.unit").forEach((unidad, n) => {
      const capitulo = unidad.querySelector("summary").textContent.trim();
      indice.push({ anio, n, titulo: capitulo, texto: simplificar(capitulo) });
      unidad.querySelectorAll(":scope > ul > li").forEach((li) => {
        const tema = (li.querySelector("summary") || li).textContent.trim();
        indice.push({ anio, n, titulo: tema, texto: simplificar(tema) });
      });
    });
  });

  const buscador = $("buscar-tema");
  const resultados = $("resultados-tema");
  buscador.addEventListener("input", () => {
    const consulta = simplificar(buscador.value.trim());
    resultados.hidden = !consulta;
    if (!consulta) return;
    const hallados = indice.filter((r) => r.texto.includes(consulta)).slice(0, 12);
    resultados.replaceChildren(...hallados.map((r) => {
      const boton = crear("button", { type: "button" }, [
        r.titulo, crear("small", { textContent: ESTRUCTURA[r.anio].etiqueta })
      ]);
      boton.addEventListener("click", () => {
        anioActual = r.anio;
        resultados.hidden = true;
        buscador.value = "";
        pintar();
        const unidad = $("programa").querySelectorAll("details.unit")[r.n];
        unidad.open = true;
        unidad.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return boton;
    }));
    if (!hallados.length) resultados.append(crear("p", { textContent: "No se encontraron temas." }));
  });
}
