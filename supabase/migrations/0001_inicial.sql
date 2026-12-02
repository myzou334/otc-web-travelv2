-- =====================================================================
-- OTC Travel Club — estructura inicial (Etapa 6)
-- Pegar completo en Supabase → SQL Editor → Run. Se puede correr una sola vez.
-- =====================================================================

-- ---------- Administradores del panel /admin ----------
-- Solo los usuarios que estén en esta tabla pueden cargar viajes y ver pedidos.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  creado timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

create policy "admins: cada admin se ve a sí mismo"
  on public.admins for select to authenticated
  using (user_id = (select auth.uid()));

-- ---------- Viajes ----------
create table public.viajes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  linea text not null check (linea in (
    'Experiencias en CABA',
    'Días de campo y escapadas',
    'Viajes nacionales',
    'Viajes internacionales',
    'Transporte y asistencia'
  )),
  destino text not null check (length(destino) between 2 and 80),
  noches integer not null default 0 check (noches >= 0),
  salida date not null,
  regreso date,
  lugares integer not null default 0 check (lugares >= 0),
  precio_monto numeric(12, 2) check (precio_monto is null or precio_monto >= 0),
  precio_moneda text not null default 'ARS' check (precio_moneda in ('ARS', 'USD')),
  salida_desde text,
  incluye text[] not null default '{}',
  no_incluye text[] not null default '{}',
  -- [{ "dia": "Día 1", "texto": "..." }, ...]
  itinerario jsonb not null default '[]',
  foto_url text,
  foto_alt text,
  publicado boolean not null default false,
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
alter table public.viajes enable row level security;

create policy "viajes: el público ve solo los publicados"
  on public.viajes for select to anon, authenticated
  using (publicado or (select public.es_admin()));

create policy "viajes: los admins cargan"
  on public.viajes for insert to authenticated
  with check ((select public.es_admin()));

create policy "viajes: los admins editan"
  on public.viajes for update to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));

create policy "viajes: los admins borran"
  on public.viajes for delete to authenticated
  using ((select public.es_admin()));

create or replace function public.tocar_actualizado()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.actualizado = now();
  return new;
end;
$$;

create trigger viajes_actualizado before update on public.viajes
  for each row execute function public.tocar_actualizado();

-- ---------- Pedidos de "Que me llamen" ----------
create table public.pedidos (
  id uuid primary key default gen_random_uuid(),
  viaje_slug text not null,
  viaje_destino text not null,
  nombre text not null check (length(nombre) between 2 and 100),
  telefono text not null check (length(telefono) between 8 and 30),
  email text check (email is null or length(email) <= 200),
  atendido boolean not null default false,
  creado timestamptz not null default now()
);
alter table public.pedidos enable row level security;

-- El público solo puede CREAR pedidos (no leerlos).
create policy "pedidos: cualquiera puede pedir que lo llamen"
  on public.pedidos for insert to anon, authenticated
  with check (atendido = false);

create policy "pedidos: los admins los ven"
  on public.pedidos for select to authenticated
  using ((select public.es_admin()));

create policy "pedidos: los admins los marcan como atendidos"
  on public.pedidos for update to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));

-- ---------- Suscriptores a promociones (Ley 25.326) ----------
create table public.suscriptores (
  email text primary key check (length(email) <= 200),
  nombre text,
  -- Dónde dio el consentimiento: 'pie' o 'que-me-llamen'
  origen text not null,
  consentimiento timestamptz not null default now(),
  baja timestamptz
);
alter table public.suscriptores enable row level security;

create policy "suscriptores: los admins los ven"
  on public.suscriptores for select to authenticated
  using ((select public.es_admin()));

-- El público no toca la tabla directo: usa estas dos funciones.
-- Suscribirse (o volver a suscribirse después de una baja).
create or replace function public.suscribir(p_email text, p_nombre text, p_origen text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_email !~ '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' then
    raise exception 'mail inválido';
  end if;
  insert into public.suscriptores (email, nombre, origen)
  values (lower(trim(p_email)), nullif(trim(p_nombre), ''), p_origen)
  on conflict (email) do update
    set consentimiento = now(),
        baja = null,
        origen = excluded.origen,
        nombre = coalesce(excluded.nombre, public.suscriptores.nombre);
end;
$$;

-- Darse de baja.
create or replace function public.dar_de_baja(p_email text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.suscriptores set baja = now()
  where email = lower(trim(p_email)) and baja is null;
$$;

revoke all on function public.suscribir(text, text, text) from public;
revoke all on function public.dar_de_baja(text) from public;
grant execute on function public.suscribir(text, text, text) to anon, authenticated;
grant execute on function public.dar_de_baja(text) to anon, authenticated;

-- ---------- Fotos de los viajes (Storage) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "fotos: los admins suben"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (select public.es_admin()));

create policy "fotos: los admins reemplazan"
  on storage.objects for update to authenticated
  using (bucket_id = 'fotos' and (select public.es_admin()));

create policy "fotos: los admins borran"
  on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (select public.es_admin()));
