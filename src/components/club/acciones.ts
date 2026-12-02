"use server";

import { supabaseConfigurado } from "@/lib/supabase/config";
import { clientePublico } from "@/lib/supabase/publico";
import { esMailValido } from "@/lib/validar";

export type EstadoClub =
  | { estado: "inicial" }
  | { estado: "error"; error: string; email: string }
  | { estado: "ok"; email: string; guardado: boolean };

/**
 * "Sumate al club": deja el mail para recibir promociones.
 * El texto del bloque aclara para qué es y que se puede dar de baja:
 * enviar el formulario es el consentimiento (Ley 25.326). Se guarda con fecha y origen "pie".
 */
export async function sumarseAlClub(
  _anterior: EstadoClub,
  datos: FormData,
): Promise<EstadoClub> {
  const email = String(datos.get("email") ?? "").trim().toLowerCase();

  if (!email) return { estado: "error", error: "Escribí tu mail.", email };
  if (!esMailValido(email) || email.length > 200) {
    return { estado: "error", error: "Revisá el mail. Por ejemplo: nombre@gmail.com.", email };
  }

  if (!supabaseConfigurado) return { estado: "ok", email, guardado: false };

  const { error } = await clientePublico().rpc("suscribir", {
    p_email: email,
    p_nombre: "",
    p_origen: "pie",
  });
  if (error) {
    console.error("No se pudo suscribir el mail:", error.message);
    return { estado: "error", error: "No pudimos guardar tu mail. Probá de nuevo en un rato.", email };
  }
  return { estado: "ok", email, guardado: true };
}

/** Darse de baja de las promociones (página /baja). */
export async function darseDeBaja(
  _anterior: EstadoClub,
  datos: FormData,
): Promise<EstadoClub> {
  const email = String(datos.get("email") ?? "").trim().toLowerCase();

  if (!email) return { estado: "error", error: "Escribí tu mail.", email };
  if (!esMailValido(email)) {
    return { estado: "error", error: "Revisá el mail. Por ejemplo: nombre@gmail.com.", email };
  }

  if (!supabaseConfigurado) return { estado: "ok", email, guardado: false };

  const { error } = await clientePublico().rpc("dar_de_baja", { p_email: email });
  if (error) {
    console.error("No se pudo dar de baja:", error.message);
    return { estado: "error", error: "No pudimos darte de baja. Probá de nuevo en un rato.", email };
  }
  return { estado: "ok", email, guardado: true };
}
