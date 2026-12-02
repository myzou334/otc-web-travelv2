/*
 * Claves de Supabase: van en `.env.local` (nunca en el repositorio).
 * Ver `.env.example`. La "publishable key" (o "anon key") es pública por diseño:
 * lo que protege los datos son las reglas RLS de supabase/migrations/0001_inicial.sql.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** Sin claves, la web funciona con los viajes de ejemplo y los formularios no guardan. */
export const supabaseConfigurado = Boolean(SUPABASE_URL && SUPABASE_KEY);
