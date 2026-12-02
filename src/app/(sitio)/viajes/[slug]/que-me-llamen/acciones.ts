"use server";

import { obtenerViaje } from "@/data/viajes";
import { supabaseConfigurado } from "@/lib/supabase/config";
import { clientePublico } from "@/lib/supabase/publico";
import { esMailValido, soloDigitos } from "@/lib/validar";

type Campos = { nombre: string; telefono: string; email: string; promociones: boolean };
type Errores = { nombre?: string; telefono?: string; email?: string; general?: string };

export type EstadoPedido =
  | { estado: "inicial" }
  | { estado: "error"; errores: Errores; valores: Campos }
  | ({ estado: "ok"; guardado: boolean } & Campos);


/**
 * Pedido de "Que me llamen": nombre + teléfono, y opcionalmente mail
 * con consentimiento para promociones (Ley 25.326: casilla desmarcada por defecto).
 * Valida acá, en el servidor (no se confía en el navegador).
 *
 * Se guarda en Supabase (tabla `pedidos` y, si eligió promociones, `suscriptores`).
 * Sin Supabase configurado, valida y confirma pero no guarda (guardado = false).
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
  if (valores.nombre.length < 2 || valores.nombre.length > 100) {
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
  const viaje = await obtenerViaje(slug);
  if (!viaje) {
    errores.nombre = "No encontramos este viaje. Volvé a la lista de viajes.";
  }

  if (!viaje || errores.nombre || errores.telefono || errores.email) {
    return { estado: "error", errores, valores };
  }

  if (!supabaseConfigurado) return { estado: "ok", guardado: false, ...valores };

  const supabase = clientePublico();
  const { error } = await supabase.from("pedidos").insert({
    viaje_slug: viaje.slug,
    viaje_destino: viaje.destino,
    nombre: valores.nombre,
    telefono: valores.telefono,
    email: valores.email || null,
  });
  if (error) {
    console.error("No se pudo guardar el pedido:", error.message);
    return {
      estado: "error",
      errores: { general: "No pudimos guardar tu pedido. Probá de nuevo o escribinos por WhatsApp." },
      valores,
    };
  }

  if (valores.promociones) {
    const { error: errorMail } = await supabase.rpc("suscribir", {
      p_email: valores.email,
      p_nombre: valores.nombre,
      p_origen: "que-me-llamen",
    });
    // El pedido ya quedó guardado: si falla el mail, no frenamos a la persona.
    if (errorMail) console.error("No se pudo suscribir el mail:", errorMail.message);
  }

  return { estado: "ok", guardado: true, ...valores };
}
