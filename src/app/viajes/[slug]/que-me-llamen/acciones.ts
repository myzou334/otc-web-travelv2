"use server";

import { buscarViaje } from "@/data/viajes";

export type EstadoPedido =
  | { estado: "inicial" }
  | {
      estado: "error";
      errores: { nombre?: string; telefono?: string };
      valores: { nombre: string; telefono: string };
    }
  | { estado: "ok"; nombre: string; telefono: string };

/** Deja solo los dígitos: "+54 9 11 5555-5555" → "5491155555555". */
function soloDigitos(texto: string) {
  return texto.replace(/\D/g, "");
}

/**
 * Pedido de "Que me llamen": nombre + teléfono.
 * Valida acá, en el servidor (no se confía en el navegador).
 *
 * ⚠️ Todavía NO se guarda en ningún lado: en la Etapa 6 se guarda en Supabase.
 */
export async function pedirLlamado(
  _anterior: EstadoPedido,
  datos: FormData,
): Promise<EstadoPedido> {
  const slug = String(datos.get("slug") ?? "");
  const nombre = String(datos.get("nombre") ?? "").trim();
  const telefono = String(datos.get("telefono") ?? "").trim();
  const digitos = soloDigitos(telefono);

  const errores: { nombre?: string; telefono?: string } = {};
  if (nombre.length < 2) {
    errores.nombre = "Escribí tu nombre.";
  }
  if (digitos.length < 8 || digitos.length > 13) {
    errores.telefono =
      "Revisá el teléfono. Poné el código de área, por ejemplo: 11 5555 5555.";
  }
  if (!buscarViaje(slug)) {
    errores.nombre = "No encontramos este viaje. Volvé a la lista de viajes.";
  }

  if (errores.nombre || errores.telefono) {
    return { estado: "error", errores, valores: { nombre, telefono } };
  }

  // TODO Etapa 6: guardar { slug, nombre, telefono, fecha } en Supabase.

  return { estado: "ok", nombre, telefono };
}
