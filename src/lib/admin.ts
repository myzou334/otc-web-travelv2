/** "Cataratas del Iguazú" → "cataratas-del-iguazu" (para la dirección web del viaje). */
export function aSlug(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Una línea por ítem; ignora las vacías. */
export function lineas(texto: string): string[] {
  return texto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/**
 * Itinerario escrito como "Día 1: Llegada y city tour", una línea por día.
 * Si una línea no tiene ":", se numera sola ("Día 3").
 */
export function textoAItinerario(texto: string): { dia: string; texto: string }[] {
  return lineas(texto).map((linea, i) => {
    const dosPuntos = linea.indexOf(":");
    if (dosPuntos > 0 && dosPuntos < 40) {
      return { dia: linea.slice(0, dosPuntos).trim(), texto: linea.slice(dosPuntos + 1).trim() };
    }
    return { dia: `Día ${i + 1}`, texto: linea };
  });
}

export function itinerarioATexto(itinerario: { dia: string; texto: string }[]): string {
  return itinerario.map((p) => `${p.dia}: ${p.texto}`).join("\n");
}

/** Fecha y hora de Buenos Aires: "2/12/2026 14:35". */
export function fechaHora(iso: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date(iso));
}
