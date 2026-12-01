/** Las 5 líneas de producto del brief. */
export type Linea =
  | "Experiencias en CABA"
  | "Días de campo y escapadas"
  | "Viajes nacionales"
  | "Viajes internacionales"
  | "Transporte y asistencia";

export type Moneda = "ARS" | "USD";

export type Viaje = {
  /** Para la URL: /viajes/[slug] (Etapa 3). */
  slug: string;
  linea: Linea;
  destino: string;
  /** 0 = viaje de un día (experiencias, días de campo). */
  noches: number;
  /** Fecha de salida en formato ISO: "2027-03-14". */
  salida: string;
  /** Lugares disponibles. 0 = completo. */
  lugares: number;
  /** Precio por persona. `null` = pendiente (se muestra como placeholder). */
  precio: { monto: number | null; moneda: Moneda };
  /** Foto real. Sin foto se muestra el placeholder "[Foto pendiente]". */
  foto?: { src: string; alt: string };

  /* --- Detalle del viaje (Etapa 3). Si faltan, se muestran como placeholder. --- */
  /** Desde dónde se sale. Ej.: "Terminal de Retiro, CABA". */
  salidaDesde?: string;
  /** Fecha de regreso en ISO. */
  regreso?: string;
  /** Qué incluye: una línea por ítem. */
  incluye?: string[];
  /** Qué no incluye. */
  noIncluye?: string[];
  /** Itinerario día por día. */
  itinerario?: { dia: string; texto: string }[];
};
