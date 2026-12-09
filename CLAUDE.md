# OTC Travel Club — web

Web de una agencia-club de viajes con sede en CABA (arranca enero 2027).
Muestra viajes y experiencias; la venta cierra por WhatsApp o "Que me llamen" (sin pago online).
Público núcleo: jubilados. Se diseña para el más exigente.

**Fuente de verdad: [docs/brief.md](docs/brief.md).** Plan por etapas: [docs/PLAN.md](docs/PLAN.md).

@AGENTS.md

## Reglas que nunca se rompen

1. **Solo 3 colores:** Crema `#F9ECE5` (fondo), Selva `#0C2B21` (logo y texto), Sol `#F2A93B` (ruta del logo y botones). Nunca texto crema sobre sol. Sol nunca como color de texto (1,7:1 sobre crema). Nada de grises, blancos ni otros colores. Excepciones: (a) un degradé de Selva semitransparente sobre una foto, solo para que el texto se lea (medir contraste); (b) los tonos de apoyo del PDF de identidad, `superficie` #FFF8F3 y `linea` #E6D8CF, solo para fondos de tarjeta y líneas finas (nunca texto); (c) sombras suaves en Selva (`shadow-tarjeta`). Los tokens están en `src/app/globals.css`; la paleta y la escala de Tailwind están borradas a propósito.
2. **Tipografía:** Plus Jakarta Sans. ExtraBold títulos, SemiBold botones, Regular texto.
3. **Texto mínimo 18 px.** Contraste AA. Botones grandes.
4. **Una acción por pantalla.**
5. **Máximo dos toques** desde un viaje hasta WhatsApp.
6. **Nada de buscador ni filtros.**
7. **Tono:** voseo, frases cortas, datos antes que adjetivos.
   - SÍ: "Bariloche, 7 noches, salida 14/3, 20 lugares" · "Precio por persona" · "Escribinos por WhatsApp" · fotos reales.
   - NO: "Una experiencia inolvidable" · "Desde" · "¡Reservá ya!" · imágenes con pinta de IA.
8. **Nada de Obelisco:** ni en imágenes ni en nombres ("Obelisco Travel Club", "Bajo el Obelisco"). Solo "OTC Travel Club".
9. **No inventar datos del cliente.** WhatsApp, CUIT, datos legales, logo, foto del header y viajes reales van como placeholder visible (ej. `[WhatsApp pendiente]`).
10. **No dibujar un logo.** Los logos están en `public/marca/` (copiados como vector del PDF de identidad del diseñador). Los PNG "LOGO V1/V2" del cliente tienen el Obelisco: NO usarlos.

## Cómo trabajar

- **Una etapa por vez**, según [docs/PLAN.md](docs/PLAN.md).
- Al terminar una etapa: mostrar el resultado y **esperar el OK** antes de seguir.
- **No adelantar etapas** ni agregar cosas que no pide la etapa actual.
- Al final de cada etapa, anotar en [docs/PROGRESO.md](docs/PROGRESO.md) qué quedó hecho (5 líneas máximo).
- Textos de la interfaz en español de Argentina.
- Antes de usar una API de Next.js, revisar `node_modules/next/dist/docs/` (la versión instalada puede diferir de lo conocido).

## Comandos

```bash
npm run dev     # servidor local en http://localhost:3000
npm run build   # build de producción
npm run lint    # ESLint
```

## Stack

Next.js (App Router, TypeScript, carpeta `src/`) + Tailwind CSS v4 + Supabase (viajes, pedidos, suscriptores, panel `/admin`).
Claves en `.env.local` (ver `.env.example`); sin claves la web usa los viajes de ejemplo. Estructura de la base: `supabase/migrations/`. Guía: [docs/SUPABASE.md](docs/SUPABASE.md).
Páginas públicas en `src/app/(sitio)/` (con encabezado y pie); panel en `src/app/admin/`.
