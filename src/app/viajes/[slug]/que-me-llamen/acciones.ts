"use server";

import { buscarViaje } from "@/data/viajes";

type Campos = { nombre: string; telefono: string; email: string; promociones: boolean };
type Errores = { nombre?: string; telefono?: string; email?: string };

export type EstadoPedido =
  | { estado: "inicial" }
  | { estado: "error"; errores: Errores; valores: Campos }
  | ({ estado: "ok" } & Campos);

/** Deja solo los dígitos: "+54 9 11 5555-5555" → "5491155555555". */
function soloDigitos(texto: string) {
  return texto.replace(/\D/g, "");
}

/** Cualquier mail (Gmail, Hotmail, del trabajo…), no solo Gmail. */
function esMailValido(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/**
 * Pedido de "Que me llamen": nombre + teléfono, y opcionalmente mail
 * con consentimiento para promociones (Ley 25.326: casilla desmarcada por defecto).
 * Valida acá, en el servidor (no se confía en el navegador).
 *
 * ⚠️ Todavía NO se guarda en ningún lado: en la Etapa 6 se guarda en Supabase.
 */
export async function pedirLlamado(
  _anterior: EstadoPedido,
  datos: FormData,
): Promise<EstadoPedido> {
  const slug = String(datos.get("slug") ?? "");
  const valores: Campos = {
    nombre: String(datos.get("nombre") ?? "").trim(),
    telefono: String(datos.get("telefono") ?? "").trim(),
    email: String(datos.get("email") ?? "").trim().toLowerCase(),
    promociones: datos.get("promociones") === "si",
  };
  const digitos = soloDigitos(valores.telefono);

  const errores: Errores = {};
  if (valores.nombre.length < 2) {
    errores.nombre = "Escribí tu nombre.";
  }
  if (digitos.length < 8 || digitos.length > 13) {
    errores.telefono = "Revisá el teléfono. Poné el código de área, por ejemplo: 11 5555 5555.";
  }
  if (valores.email && !esMailValido(valores.email)) {
    errores.email = "Revisá el mail. Por ejemplo: nombre@gmail.com.";
  }
  if (valores.promociones && !valores.email) {
    errores.email = "Para recibir promociones, escribí tu mail.";
  }
  if (!buscarViaje(slug)) {
    errores.nombre = "No encontramos este viaje. Volvé a la lista de viajes.";
  }

  if (errores.nombre || errores.telefono || errores.email) {
    return { estado: "error", errores, valores };
  }

  // TODO Etapa 6: guardar en Supabase
  //   pedido: { slug, nombre, telefono, email, fecha }
  //   si promociones: suscriptor { email, nombre, consentimiento: fecha + origen "que-me-llamen" }

  return { estado: "ok", ...valores };
}
