-- =====================================================================
-- OTC Travel Club — permisos de tabla (Etapa 6)
-- Los proyectos nuevos de Supabase no dan permisos automáticos a las tablas nuevas.
-- Esto otorga SOLO lo necesario; lo fino lo siguen controlando las reglas RLS de 0001.
-- Pegar en Supabase → SQL Editor → Run (después de 0001). Se puede correr más de una vez.
-- =====================================================================

grant usage on schema public to anon, authenticated;

-- Viajes: todos leen (RLS deja ver solo los publicados); los admins cargan y editan.
grant select on public.viajes to anon, authenticated;
grant insert, update, delete on public.viajes to authenticated;

-- Pedidos: el público solo crea; los admins leen y marcan "ya lo llamé".
grant insert on public.pedidos to anon, authenticated;
grant select, update on public.pedidos to authenticated;

-- Suscriptores: el público usa las funciones suscribir / dar_de_baja; los admins leen.
grant select on public.suscriptores to authenticated;

-- Admins: cada uno puede comprobar que es admin.
grant select on public.admins to authenticated;

-- Funciones que usan las reglas y los formularios.
grant execute on function public.es_admin() to anon, authenticated;
grant execute on function public.suscribir(text, text, text) to anon, authenticated;
grant execute on function public.dar_de_baja(text) to anon, authenticated;
