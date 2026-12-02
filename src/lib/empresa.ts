/*
 * ⚠️ Datos legales de la empresa — TODOS PENDIENTES DEL CLIENTE. No inventar.
 * Mientras estén en null, la web muestra un placeholder visible.
 */
export const EMPRESA = {
  nombre: "OTC Travel Club",
  razonSocial: null as string | null,
  cuit: null as string | null,
  /** Número de legajo de agencia de viajes (Ley 18.829). A confirmar con el cliente. */
  legajo: null as string | null,
  /** Domicilio legal (aunque el local sea virtual). */
  domicilio: null as string | null,
  email: null as string | null,
};

/** Página oficial vigente para iniciar un reclamo (Ventanilla Federal Única, Disp. 890/2025). */
export const URL_DEFENSA_CONSUMIDOR =
  "https://www.argentina.gob.ar/servicio/iniciar-un-reclamo-ante-defensa-del-consumidor";

/** Devuelve el dato o un placeholder visible: "[CUIT pendiente]". */
export function datoOPendiente(valor: string | null, etiqueta: string): string {
  return valor ?? `[${etiqueta} pendiente]`;
}
