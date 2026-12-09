"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { TAG_VIAJES } from "@/data/viajes";
import { aSlug, lineas, textoAItinerario } from "@/lib/admin";
import { supabaseConfigurado } from "@/lib/supabase/config";
import { adminActual, clienteConSesion } from "@/lib/supabase/servidor";
import type { Linea, Moneda } from "@/types/viaje";

/* ======================= Ingresar / salir ======================= */

export type EstadoIngreso = { error?: string; email?: string };

export async function ingresar(_a: EstadoIngreso, datos: FormData): Promise<EstadoIngreso> {
  const email = String(datos.get("email") ?? "").trim().toLowerCase();
  const clave = String(datos.get("clave") ?? "");
  if (!supabaseConfigurado) return { error: "Falta configurar Supabase.", email };
  if (!email || !clave) return { error: "Escribí tu mail y tu contraseña.", email };

  const supabase = await clienteConSesion();
  const { error } = await supabase.auth.signInWithPassword({ email, password: clave });
  if (error) return { error: "El mail o la contraseña no coinciden.", email };

  if (!(await adminActual())) {
    await supabase.auth.signOut();
    return { error: "Este usuario no tiene permiso para usar el panel.", email };
  }
  redirect("/admin");
}

export async function salir() {
  const supabase = await clienteConSesion();
  await supabase.auth.signOut();
  redirect("/admin/ingresar");
}

/* ======================= Viajes ======================= */

const LINEAS: Linea[] = [
  "Experiencias en CABA",
  "Días de campo y escapadas",
  "Viajes nacionales",
  "Viajes internacionales",
  "Transporte y asistencia",
];

export type CamposViaje = {
  id: string;
  destino: string;
  linea: string;
  slug: string;
  salida: string;
  regreso: string;
  noches: string;
  lugares: string;
  precioMonto: string;
  precioMoneda: string;
  salidaDesde: string;
  incluye: string;
  noIncluye: string;
  itinerario: string;
  fotoActual: string;
  fotoAlt: string;
  publicado: boolean;
};

export type EstadoViaje = {
  errores?: Partial<Record<keyof CamposViaje | "foto" | "general", string>>;
  valores?: CamposViaje;
};

const TIPOS_FOTO: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function leerCampos(d: FormData): CamposViaje {
  const t = (k: string) => String(d.get(k) ?? "").trim();
  return {
    id: t("id"),
    destino: t("destino"),
    linea: t("linea"),
    slug: t("slug"),
    salida: t("salida"),
    regreso: t("regreso"),
    noches: t("noches"),
    lugares: t("lugares"),
    precioMonto: t("precioMonto").replace(/\./g, "").replace(",", "."),
    precioMoneda: t("precioMoneda") || "ARS",
    salidaDesde: t("salidaDesde"),
    incluye: String(d.get("incluye") ?? ""),
    noIncluye: String(d.get("noIncluye") ?? ""),
    itinerario: String(d.get("itinerario") ?? ""),
    fotoActual: t("fotoActual"),
    fotoAlt: t("fotoAlt"),
    publicado: d.get("publicado") === "si",
  };
}

const entero = (s: string) => (/^\d+$/.test(s) ? Number(s) : NaN);
const esFecha = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

/** Crea o edita un viaje. Al guardar, la web pública se actualiza al instante. */
export async function guardarViaje(_a: EstadoViaje, datos: FormData): Promise<EstadoViaje> {
  const v = leerCampos(datos);
  const errores: NonNullable<EstadoViaje["errores"]> = {};

  if (!(await adminActual())) {
    return { errores: { general: "Tu sesión se cerró. Volvé a ingresar." }, valores: v };
  }

  const slug = aSlug(v.slug || v.destino);
  const noches = entero(v.noches || "0");
  const lugares = entero(v.lugares || "0");
  const monto = v.precioMonto === "" ? null : Number(v.precioMonto);

  if (v.destino.length < 2 || v.destino.length > 80) errores.destino = "Escribí el destino.";
  if (!LINEAS.includes(v.linea as Linea)) errores.linea = "Elegí el tipo de viaje.";
  if (!slug) errores.slug = "Escribí una dirección web (solo letras y números).";
  if (!esFecha(v.salida)) errores.salida = "Elegí la fecha de salida.";
  if (v.regreso && !esFecha(v.regreso)) errores.regreso = "Revisá la fecha de regreso.";
  if (v.regreso && esFecha(v.salida) && v.regreso < v.salida) {
    errores.regreso = "El regreso no puede ser antes de la salida.";
  }
  if (Number.isNaN(noches)) errores.noches = "Poné un número (0 si es de un día).";
  if (Number.isNaN(lugares)) errores.lugares = "Poné un número (0 si está completo).";
  if (monto !== null && (Number.isNaN(monto) || monto < 0)) {
    errores.precioMonto = "Poné solo el número, por ejemplo 1250000. Vacío si todavía no está.";
  }
  if (v.precioMoneda !== "ARS" && v.precioMoneda !== "USD") errores.precioMoneda = "Elegí la moneda.";

  // Foto nueva (opcional)
  const foto = datos.get("foto");
  const hayFoto = foto instanceof File && foto.size > 0;
  if (hayFoto) {
    if (!TIPOS_FOTO[foto.type]) errores.foto = "La foto tiene que ser JPG, PNG o WEBP.";
    else if (foto.size > 5 * 1024 * 1024) errores.foto = "La foto pesa más de 5 MB. Achicala y probá de nuevo.";
  }

  if (Object.keys(errores).length) return { errores, valores: v };

  const supabase = await clienteConSesion();

  let fotoUrl = v.fotoActual || null;
  if (hayFoto) {
    const ruta = `viajes/${slug}-${Date.now()}.${TIPOS_FOTO[foto.type]}`;
    const { error } = await supabase.storage
      .from("fotos")
      .upload(ruta, foto, { contentType: foto.type, upsert: false });
    if (error) {
      console.error("No se pudo subir la foto:", error.message);
      return { errores: { foto: "No se pudo subir la foto. Probá de nuevo." }, valores: v };
    }
    fotoUrl = supabase.storage.from("fotos").getPublicUrl(ruta).data.publicUrl;
  }

  const fila = {
    slug,
    linea: v.linea as Linea,
    destino: v.destino,
    noches,
    salida: v.salida,
    regreso: v.regreso || null,
    lugares,
    precio_monto: monto,
    precio_moneda: v.precioMoneda as Moneda,
    salida_desde: v.salidaDesde || null,
    incluye: lineas(v.incluye),
    no_incluye: lineas(v.noIncluye),
    itinerario: textoAItinerario(v.itinerario),
    foto_url: fotoUrl,
    foto_alt: v.fotoAlt || null,
    publicado: v.publicado,
  };

  const { error } = v.id
    ? await supabase.from("viajes").update(fila).eq("id", v.id)
    : await supabase.from("viajes").insert(fila);

  if (error) {
    console.error("No se pudo guardar el viaje:", error.message);
    if (error.code === "23505") {
      return { errores: { slug: "Ya hay otro viaje con esa dirección web. Cambiala." }, valores: v };
    }
    return { errores: { general: "No se pudo guardar. Probá de nuevo." }, valores: v };
  }

  updateTag(TAG_VIAJES); // la web pública muestra el cambio en el próximo pedido
  redirect(`/admin?guardado=${encodeURIComponent(v.destino)}`);
}

/**
 * Borra un viaje para siempre (y su foto). Para solo sacarlo de la web,
 * alcanza con destildar "Publicado".
 */
export async function borrarViaje(datos: FormData) {
  const id = String(datos.get("id") ?? "");
  if (!id || !(await adminActual())) redirect("/admin");

  const supabase = await clienteConSesion();
  const { data: fila } = await supabase
    .from("viajes")
    .select("destino, foto_url")
    .eq("id", id)
    .maybeSingle();
  if (!fila) redirect("/admin");

  const { error } = await supabase.from("viajes").delete().eq("id", id);
  if (error) {
    console.error("No se pudo borrar el viaje:", error.message);
    redirect(`/admin/viajes/${id}?error=borrar`);
  }

  // La foto vive en el almacenamiento "fotos": se borra también para no dejar basura.
  const marca = "/storage/v1/object/public/fotos/";
  if (fila.foto_url?.includes(marca)) {
    const ruta = decodeURIComponent(fila.foto_url.split(marca)[1]);
    const { error: errorFoto } = await supabase.storage.from("fotos").remove([ruta]);
    if (errorFoto) console.error("No se pudo borrar la foto:", errorFoto.message);
  }

  updateTag(TAG_VIAJES); // desaparece de la web al instante
  redirect(`/admin?borrado=${encodeURIComponent(fila.destino)}`);
}

/* ======================= Pedidos ======================= */

export async function marcarAtendido(datos: FormData) {
  const id = String(datos.get("id") ?? "");
  const atendido = datos.get("atendido") === "si";
  if (!id || !(await adminActual())) return;
  const supabase = await clienteConSesion();
  const { error } = await supabase.from("pedidos").update({ atendido }).eq("id", id);
  if (error) console.error("No se pudo actualizar el pedido:", error.message);
  refresh();
}
