/*
 * Claves de Supabase: van en `.env.local` (nunca en el repositorio).
 * Ver `.env.example`. La "publishable key" (o "anon key") es pública por diseño:
 * lo que protege los datos son las reglas RLS de supabase/migrations/0001_inicial.sql.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** La URL tiene que ser https://… y la clave no puede ser la del ejemplo. */
function clavesValidas(): boolean {
  // "xxxx" = todavía es el valor de ejemplo de .env.example
  if (!SUPABASE_URL || !SUPABASE_KEY) return false;
  if (SUPABASE_URL.includes("xxxx") || SUPABASE_KEY.includes("xxxx")) return false;
  try {
    return new URL(SUPABASE_URL).protocol === "https:";
  } catch {
    return false;
  }
}

/** Sin claves válidas, la web funciona con los viajes de ejemplo y los formularios no guardan. */
export const supabaseConfigurado = clavesValidas();
