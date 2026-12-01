import type { Viaje } from "@/types/viaje";

/*
 * ⚠️ VIAJES DE EJEMPLO — NO SON REALES.
 * Sirven para armar el diseño (Etapa 2). Los reales los pasa el cliente
 * y en la Etapa 6 se cargan desde Supabase.
 * Los precios quedan en null a propósito: se muestran como "[Precio pendiente]".
 */
export const VIAJES_SON_EJEMPLO = true;

export function buscarViaje(slug: string): Viaje | undefined {
  return viajes.find((v) => v.slug === slug);
}

export const viajes: Viaje[] = [
  {
    slug: "bariloche",
    linea: "Viajes nacionales",
    destino: "Bariloche",
    noches: 7,
    salida: "2027-03-14",
    lugares: 20,
    precio: { monto: null, moneda: "ARS" },
  },
  {
    slug: "cataratas-del-iguazu",
    linea: "Viajes nacionales",
    destino: "Cataratas del Iguazú",
    noches: 4,
    salida: "2027-04-08",
    lugares: 4,
    precio: { monto: null, moneda: "ARS" },
  },
  {
    slug: "dia-de-campo-en-estancia",
    linea: "Días de campo y escapadas",
    destino: "Día de campo en estancia",
    noches: 0,
    salida: "2027-02-20",
    lugares: 30,
    precio: { monto: null, moneda: "ARS" },
  },
  {
    slug: "noche-de-tango",
    linea: "Experiencias en CABA",
    destino: "Noche de tango",
    noches: 0,
    salida: "2027-02-12",
    lugares: 12,
    precio: { monto: null, moneda: "ARS" },
  },
  {
    slug: "mendoza",
    linea: "Viajes nacionales",
    destino: "Mendoza",
    noches: 5,
    salida: "2027-03-25",
    lugares: 16,
    precio: { monto: null, moneda: "ARS" },
  },
  {
    slug: "rio-de-janeiro",
    linea: "Viajes internacionales",
    destino: "Río de Janeiro",
    noches: 7,
    salida: "2027-05-02",
    lugares: 18,
    precio: { monto: null, moneda: "USD" },
  },
];
