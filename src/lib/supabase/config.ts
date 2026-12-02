/*
 * Claves de Supabase: van en `.env.local` (nunca en el repositorio).
 * Ver `.env.example`. La "publishable key" (o "anon key") es pública por diseño:
 * lo que protege los datos son las reglas RLS de supabase/migrations/0001_inicial.sql.
 */

/**
 * Se queda solo con la base "https://<id>.supabase.co", aunque en .env.local hayan pegado
 * la dirección de la API ("…/rest/v1/"), con barra final o con espacios.
 */
export function baseSupabase(valor: string | undefined): string {
  const limpio = (valor ?? "").trim().replace(/^["']|["']$/g, "");
  if (!limpio || limpio.includes("xxxx")) return ""; // vacío o todavía el ejemplo
  try {
    const url = new URL(limpio);
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}

export const SUPABASE_URL = baseSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL);
export const SUPABASE_KEY = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "").trim();

/** Sin URL y clave válidas, la web funciona con los viajes de ejemplo y los formularios no guardan. */
export const supabaseConfigurado = Boolean(
  SUPABASE_URL && SUPABASE_KEY && !SUPABASE_KEY.includes("xxxx"),
);
