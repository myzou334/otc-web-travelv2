import type { Viaje } from "@/types/viaje";

/*
 * ⚠️ VIAJES DE EJEMPLO — NO SON REALES.
 * Se muestran solo mientras Supabase no está configurado (ver src/data/viajes.ts).
 * Los reales se cargan desde el panel /admin.
 * Los precios quedan en null a propósito: se muestran como "[Precio pendiente]".
 * Las fotos de public/ejemplos/ son del cliente (costa atlántica), sin metadatos.
 */
export const viajesEjemplo: Viaje[] = [
  {
    slug: "mar-del-plata",
    linea: "Viajes nacionales",
    destino: "Mar del Plata",
    noches: 5,
    salida: "2027-02-08",
    lugares: 20,
    precio: { monto: null, moneda: "ARS" },
    foto: {
      src: "/ejemplos/mar-del-plata.jpg",
      alt: "La bahía de Mar del Plata con los edificios de la costa",
    },
  },
  {
    slug: "san-clemente-del-tuyu",
    linea: "Días de campo y escapadas",
    destino: "San Clemente del Tuyú",
    noches: 2,
    salida: "2027-02-19",
    lugares: 4,
    precio: { monto: null, moneda: "ARS" },
    foto: {
      src: "/ejemplos/san-clemente-puerto.jpg",
      alt: "Lanchas en el puerto de San Clemente al atardecer",
    },
  },
  {
    slug: "parque-acuatico-san-clemente",
    linea: "Días de campo y escapadas",
    destino: "Parque acuático en San Clemente",
    noches: 0,
    salida: "2027-01-23",
    lugares: 30,
    precio: { monto: null, moneda: "ARS" },
    foto: {
      src: "/ejemplos/san-clemente-parque-acuatico.jpg",
      alt: "Vista aérea de las piletas y toboganes del parque acuático",
    },
  },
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
    lugares: 0,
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
];
