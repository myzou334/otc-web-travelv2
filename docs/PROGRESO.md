# Progreso

Una entrada por etapa terminada (5 líneas máximo).

## Etapa 0 — Preparación

- Proyecto Next.js 16 (App Router, TypeScript, Tailwind v4, ESLint, `src/`) creado y commiteado.
- Docs: `brief.md`, `PLAN.md`, `PROGRESO.md` y `CLAUDE.md` en la raíz.
- VS Code: extensiones recomendadas y formateo al guardar.

## Etapa 1 — Tokens y componentes base

- Tokens en `src/app/globals.css`: paleta y escala de Tailwind borradas; solo crema/selva/sol y tamaños de 18 px para arriba.
- Plus Jakarta Sans (400/600/800) vía `next/font`. Contrastes medidos: Selva/Crema 13,1:1 · Selva/Sol 7,6:1.
- Componentes en `src/components/`: `Boton` (primario/secundario, 56 px), `Titulo` (h1–h3), `Tarjeta` + `FotoPendiente`.
- Página `/estilo` (noindex). Inicio de la plantilla reemplazado por un placeholder; CSS compilado sin colores extra.
