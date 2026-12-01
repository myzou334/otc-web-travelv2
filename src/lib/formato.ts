import type { Moneda } from "@/types/viaje";

/** "2027-03-14" → "14/3" (como lo escribe el brief). */
export function fechaCorta(iso: string): string {
  const [, mes, dia] = iso.split("-").map(Number);
  return `${dia}/${mes}`;
}

/** 1250000, "ARS" → "$ 1.250.000" · 1500, "USD" → "US$ 1.500" */
export function precio(monto: number | null, moneda: Moneda): string {
  if (monto === null) return "[Precio pendiente]";
  const numero = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(monto);
  // Espacio duro ( ): el símbolo nunca queda separado del número.
  return moneda === "USD" ? `US$ ${numero}` : `$ ${numero}`;
}

/** Duración para mostrar: 7 → { valor: "7", etiqueta: "noches" } · 0 → "1 día". */
export function duracion(noches: number): { valor: string; etiqueta: string } {
  if (noches === 0) return { valor: "1", etiqueta: "día" };
  return { valor: String(noches), etiqueta: noches === 1 ? "noche" : "noches" };
}
