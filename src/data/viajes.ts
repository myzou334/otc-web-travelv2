import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { clientePublico } from "@/lib/supabase/publico";
import { supabaseConfigurado } from "@/lib/supabase/config";
import type { Linea, Moneda, Viaje } from "@/types/viaje";
import { viajesEjemplo } from "./viajes-ejemplo";

/** Etiqueta de caché: el panel /admin la invalida al guardar (updateTag). */
export const TAG_VIAJES = "viajes";

/** Fila de la tabla `viajes` en Supabase. */
export type FilaViaje = {
  id: string;
  slug: string;
  linea: Linea;
  destino: string;
  noches: number;
  salida: string;
  regreso: string | null;
  lugares: number;
  precio_monto: number | string | null;
  precio_moneda: Moneda;
  salida_desde: string | null;
  incluye: string[];
  no_incluye: string[];
  itinerario: { dia: string; texto: string }[];
  foto_url: string | null;
  foto_alt: string | null;
  publicado: boolean;
};

export function filaAViaje(f: FilaViaje): Viaje {
  return {
    id: f.id,
    slug: f.slug,
    linea: f.linea,
    destino: f.destino,
    noches: f.noches,
    salida: f.salida,
    regreso: f.regreso ?? undefined,
    lugares: f.lugares,
    precio: {
      monto: f.precio_monto === null ? null : Number(f.precio_monto),
      moneda: f.precio_moneda,
    },
    salidaDesde: f.salida_desde ?? undefined,
    incluye: f.incluye,
    noIncluye: f.no_incluye,
    itinerario: f.itinerario,
    foto: f.foto_url ? { src: f.foto_url, alt: f.foto_alt || f.destino } : undefined,
    publicado: f.publicado,
  };
}

/**
 * Próximas salidas publicadas, ordenadas por fecha.
 * Sin Supabase configurado: los viajes de ejemplo (sonEjemplo = true).
 */
export async function obtenerViajes(): Promise<{ viajes: Viaje[]; sonEjemplo: boolean }> {
  "use cache";
  cacheTag(TAG_VIAJES);
  cacheLife("hours"); // además, se invalida al instante cuando se guarda en /admin

  if (!supabaseConfigurado) return { viajes: viajesEjemplo, sonEjemplo: true };

  const hoy = new Date().toISOString().slice(0, 10);
  const { data, error } = await clientePublico()
    .from("viajes")
    .select("*")
    .eq("publicado", true)
    .gte("salida", hoy)
    .order("salida");

  if (error) throw new Error(`No se pudieron leer los viajes: ${error.message}`);
  return { viajes: (data as FilaViaje[]).map(filaAViaje), sonEjemplo: false };
}

/** Un viaje publicado por su slug (o undefined). */
export async function obtenerViaje(slug: string): Promise<Viaje | undefined> {
  const { viajes } = await obtenerViajes();
  return viajes.find((v) => v.slug === slug);
}

/**
 * Para generateStaticParams. Con Cache Components tiene que devolver al menos uno:
 * si todavía no hay viajes, se usa un slug que da "No encontramos esta página".
 */
export async function slugsDeViajes(): Promise<{ slug: string }[]> {
  const { viajes } = await obtenerViajes();
  return viajes.length ? viajes.map((v) => ({ slug: v.slug })) : [{ slug: "sin-viajes" }];
}
