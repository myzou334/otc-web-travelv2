import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigurado } from "@/lib/supabase/config";

/**
 * Corre antes de cada pedido a /admin: renueva la sesión de Supabase
 * (cookies) y manda a /admin/ingresar a quien no inició sesión.
 */
export async function proxy(request: NextRequest) {
  // Sin claves válidas, el panel muestra "Falta configurar Supabase".
  if (!supabaseConfigurado) return NextResponse.next();

  let respuesta = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(aGuardar, encabezados) {
        for (const { name, value } of aGuardar) request.cookies.set(name, value);
        respuesta = NextResponse.next({ request });
        for (const { name, value, options } of aGuardar) respuesta.cookies.set(name, value, options);
        for (const [k, v] of Object.entries(encabezados ?? {})) respuesta.headers.set(k, v);
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const esIngreso = request.nextUrl.pathname.startsWith("/admin/ingresar");

  if (!data.user && !esIngreso) {
    const destino = request.nextUrl.clone();
    destino.pathname = "/admin/ingresar";
    destino.search = "";
    return NextResponse.redirect(destino);
  }

  respuesta.headers.set("Cache-Control", "private, no-store");
  return respuesta;
}

export const config = {
  matcher: ["/admin/:path*"],
};
