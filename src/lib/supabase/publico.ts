import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

/**
 * Cliente SIN sesión (rol "anon"): leer viajes publicados, crear pedidos
 * y suscribir mails. No usa cookies, así que se puede usar dentro de 'use cache'.
 */
export function clientePublico() {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
