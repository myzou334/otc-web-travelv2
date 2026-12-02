import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigurado } from "./config";

/**
 * Cliente CON la sesión del usuario (cookies): para el panel /admin.
 * Las reglas RLS dejan hacer cambios solo a quien está en la tabla `admins`.
 */
export async function clienteConSesion() {
  const almacen = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return almacen.getAll();
      },
      setAll(aGuardar) {
        try {
          for (const { name, value, options } of aGuardar) almacen.set(name, value, options);
        } catch {
          // Llamado desde un Server Component: no puede escribir cookies.
          // No pasa nada: el proxy (src/proxy.ts) renueva la sesión en cada pedido a /admin.
        }
      },
    },
  });
}

/** El usuario logueado, si es admin. Si no, null. */
export async function adminActual() {
  // Todo lo del panel se arma en el momento (la sesión usa la hora actual): nada de prerender.
  await connection();
  if (!supabaseConfigurado) return null;
  const supabase = await clienteConSesion();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: fila } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  return fila ? { id: data.user.id, email: data.user.email ?? "" } : null;
}
