"use server";

import { esMailValido } from "@/lib/validar";

export type EstadoClub =
  | { estado: "inicial" }
  | { estado: "error"; error: string; email: string }
  | { estado: "ok"; email: string };

/**
 * "Sumate al club": deja el mail para recibir promociones.
 * El texto del bloque aclara para qué es y que se puede dar de baja:
 * enviar el formulario es el consentimiento (Ley 25.326).
 *
 * ⚠️ Todavía NO se guarda: en la Etapa 6 se guarda en Supabase
 *    { email, consentimiento: fecha + origen "pie" }.
 */
export async function sumarseAlClub(
  _anterior: EstadoClub,
  datos: FormData,
): Promise<EstadoClub> {
  const email = String(datos.get("email") ?? "").trim().toLowerCase();

  if (!email) return { estado: "error", error: "Escribí tu mail.", email };
  if (!esMailValido(email)) {
    return { estado: "error", error: "Revisá el mail. Por ejemplo: nombre@gmail.com.", email };
  }

  // TODO Etapa 6: guardar en Supabase.
  return { estado: "ok", email };
}
