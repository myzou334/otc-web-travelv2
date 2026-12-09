# Progreso

Una entrada por etapa terminada (5 líneas máximo).

## Etapa 0 — Preparación

- Proyecto Next.js 16 (App Router, TypeScript, Tailwind v4, ESLint, `src/`) creado y commiteado.
- Docs: `brief.md`, `PLAN.md`, `PROGRESO.md` y `CLAUDE.md` en la raíz.
- VS Code: extensiones recomendadas y formateo al guardar.

## Etapa 1 — Tokens y componentes base

- Tokens en `src/app/globals.css`: paleta y escala de Tailwind borradas; solo crema/selva/sol y tamaños de 18 px para arriba.
- Plus Jakarta Sans (400/600/800) vía `next/font`. Contrastes medidos: Selva/Crema 13,1:1 · Selva/Sol 7,6:1.
- Componentes: `Boton` (56 px), `Titulo` (h1–h3), `Tarjeta`, `FotoPendiente` y `TarjetaViaje` (propuesta B elegida: ficha de datos, toda tocable, aviso de cupo sobre la foto, línea en Regular).
- `/estilo` (noindex) muestra todo. Pendiente del cliente: umbral "quedan pocos" (hoy 5), qué hacer con viajes completos, moneda de internacionales.

## Etapa 2 — Inicio

- `/`: encabezado con logo en texto (en todas las páginas), header con foto de Copacabana (Raphael Souza, Unsplash) y "¿Viajamos juntos?" sin recuadro (sobre la foto con degradé en compu, debajo en celular).
- "Próximas salidas": grilla 1/2/3 columnas con 6 viajes de ejemplo de `src/data/viajes.ts` (precios en null, aviso visible de ejemplo).
- Sin buscador ni filtros. Los links "Ver este viaje" van a `/viajes/[slug]` (dan 404 hasta la Etapa 3).

## Etapa 3 — Detalle del viaje

- `/viajes/[slug]`: una página por viaje (generadas de antemano), foto, línea, destino, las 3 cajitas, "El viaje", "Qué incluye", "Qué no incluye", "Día por día" (placeholders visibles si faltan).
- Compu: precio + "Quiero este viaje" + "Prefiero que me llamen" en columna fija a la derecha. Celular/tablet: barra fija abajo (precio + botón a todo el ancho).
- Piezas compartidas con la tarjeta: `DatosViaje`, `FotoViaje`. Página 404 en castellano. Los botones de cierre todavía no hacen nada (Etapa 4).

## Etapa 4 — Cierre

- "Quiero este viaje" abre WhatsApp con mensaje precargado ("Hola, quiero anotarme: Bariloche, salida domingo 14 de marzo de 2027…"). 2 toques desde la tarjeta.
- Número de WhatsApp en un solo lugar: `src/lib/contacto.ts` (hoy `null` → abre WhatsApp sin contacto y muestra "[WhatsApp pendiente]").
- "Prefiero que me llamen" → `/viajes/[slug]/que-me-llamen`: nombre + teléfono, validación en el servidor, confirmación. Todavía NO se guarda (opción A: se conecta a Supabase en la Etapa 6).
- Detalle y formulario con `instant = false` (página completa de una vez, sin esqueleto). Revisar en la Etapa 7.
- Agregado: mail opcional + casilla "Quiero recibir promociones" (desmarcada, Ley 25.326) en "Que me llamen". Bloque "Sumate al club" en el pie → Etapa 5; guardado y baja → Etapa 6.

## Etapa 5 — Pie legal, condiciones y reclamos

- Pie en todas las páginas (fondo Selva): "Sumate al club" (mail para promociones), datos de la empresa, contacto y links legales. Datos legales en un solo lugar: `src/lib/empresa.ts` (todos pendientes).
- Páginas `/condiciones`, `/reclamos` y `/arrepentimiento` (Res. 424/2020): solo hechos del brief; texto legal como placeholder para el asesor del cliente.
- Reclamos → página oficial vigente de Defensa del Consumidor (la Res. 274/2021 fue derogada por la Disp. 890/2025).
- "Sumate al club" valida y confirma; todavía no guarda (Etapa 6). Validación de mail compartida en `src/lib/validar.ts`.

## Etapa 6 — Supabase y panel

- Base: `supabase/migrations/0001_inicial.sql` (tablas, RLS, fotos) + `0002_permisos.sql` (permisos de tabla). Guía: `docs/SUPABASE.md`.
- Web lee viajes de Supabase con caché (se actualiza al guardar en el panel); sin claves usa los de ejemplo. Pedidos, mails y bajas (`/baja`) se guardan.
- Panel `/admin`: cargar/editar/despublicar/borrar viajes con foto (hasta 5 MB), pedidos ("Ya lo llamé"), mails para promociones + descarga para Excel.
- Probado con Supabase real: carga y borrado de viaje (cliente), suscripción y baja (servidor). Ojo: el plan gratis pausa el proyecto tras 7 días sin uso.
