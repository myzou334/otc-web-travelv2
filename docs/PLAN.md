# Plan por etapas

Una etapa por vez. Al terminar cada una: mostrar el resultado, esperar el OK y anotar en [PROGRESO.md](PROGRESO.md).

## Etapa 1 — Tokens de diseño y componentes base

**Objetivo:** definir colores (solo Crema, Selva, Sol), tipografía Plus Jakarta Sans y tamaños (mínimo 18 px) como tokens de Tailwind, y armar los componentes base: botón, tarjeta y títulos.

**Terminada cuando:** la página `/estilo` muestra los 3 colores, los pesos de la tipografía, la escala de tamaños, el botón, la tarjeta y los títulos; no hay ningún color fuera de los 3; todo el texto mide 18 px o más; `npm run lint` y `npm run build` pasan.

## Etapa 2 — Inicio

**Objetivo:** página de inicio con header (foto de playa, placeholder hasta tener la de Unsplash) y la grilla de viajes justo debajo, con 6 viajes de ejemplo en un archivo de datos local.

**Terminada cuando:** en `/` se ve el header y debajo 6 tarjetas con destino, noches, fecha, cupo, precio por persona y un solo botón "Ver este viaje"; no hay buscador ni filtros; se ve bien en celular y en compu; los viajes de ejemplo están marcados como tales.

## Etapa 3 — Detalle del viaje

**Objetivo:** página de cada viaje con sus datos y el botón "Quiero este viaje"; en el celular, barra fija abajo con el precio y el botón.

**Terminada cuando:** desde cada tarjeta se llega a su detalle; el detalle tiene una sola acción principal; en un ancho de celular la barra fija queda visible al hacer scroll y no tapa contenido.

## Etapa 4 — Cierre

**Objetivo:** "Quiero este viaje" abre WhatsApp con mensaje precargado (viaje + fecha) o el formulario "Que me llamen" (nombre y teléfono).

**Terminada cuando:** desde una tarjeta se llega a WhatsApp en 2 toques como máximo; el mensaje trae viaje y fecha; el formulario valida nombre y teléfono y confirma el envío; el número de WhatsApp es un placeholder visible y fácil de cambiar en un solo lugar.

## Etapa 5 — Pie legal, condiciones y reclamos

**Objetivo:** pie con datos de la empresa, CUIT, links a condiciones y al canal de reclamos (Defensa del Consumidor), más las páginas de condiciones y reclamos. Sumar en el pie un bloque "Sumate al club" para dejar el mail y recibir promociones (casilla de consentimiento desmarcada, Ley 25.326).

**Terminada cuando:** el pie aparece en todas las páginas; las páginas `/condiciones` y `/reclamos` existen; todos los datos legales faltantes figuran como placeholder visible.

## Etapa 6 — Supabase y carga de viajes

**Objetivo:** tabla de viajes en Supabase que reemplaza al archivo local, y una forma simple de cargar viajes reales. Guardar también los pedidos de "Que me llamen" y los mails para promociones (con fecha y origen del consentimiento, y forma de darse de baja).

**Terminada cuando:** la web lee los viajes desde Supabase; se puede cargar, editar y despublicar un viaje sin tocar código; las claves están en variables de entorno y no en el repositorio.

## Etapa 7 — Diseño visual y animaciones

**Objetivo:** subir el nivel estético sin romper las reglas (3 colores, 18 px, una acción por pantalla, público jubilado). Fotos reales en viajes y header si el cliente las pasa; logo final si llega (la ruta curva en Sol como recurso gráfico, sin dibujar un logo nuevo); más ritmo en el inicio (ej. una sección corta "Cómo funciona" y otra del club, con datos y sin adjetivos); pulido de espacios y jerarquía. Microanimaciones con criterio: la tarjeta responde al tocarla, transición suave tarjeta → detalle, fotos con fundido al cargar. Todas se apagan con "reducir movimiento". Nada de animaciones al hacer scroll ni fotos que se muevan solas.

**Terminada cuando:** el cliente aprueba el inicio, la tarjeta y el detalle en celular y compu; las animaciones se ven fluidas en un celular de gama media y se desactivan con "reducir movimiento"; no se agregó ningún color, tamaño menor a 18 px ni segunda acción por pantalla.

## Etapa 8 — Revisión: celular, accesibilidad y velocidad

**Objetivo:** revisar todo en celular, corregir accesibilidad (contraste AA, tamaños, foco, textos alternativos) y optimizar velocidad. Página amable si Supabase no responde ("Estamos con un problema, escribinos por WhatsApp"). Revisar `instant = false` en las páginas de viaje.

**Terminada cuando:** Lighthouse en celular da 90 o más en Accesibilidad y Rendimiento; se recorrió el flujo completo (inicio → detalle → WhatsApp / "Que me llamen") en un celular real; no queda texto de menos de 18 px.

## Etapa 9 — Publicación

**Objetivo:** publicar la web en el dominio .com.ar. Pasar Supabase a un plan que no se pause.

**Terminada cuando:** la web abre en el dominio con HTTPS; el flujo hasta WhatsApp funciona en producción; los placeholders pendientes del cliente están listados y comunicados.
