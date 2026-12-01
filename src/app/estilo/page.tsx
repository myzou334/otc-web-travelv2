import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { TarjetaViaje } from "@/components/TarjetaViaje";
import { Titulo } from "@/components/Titulo";
import type { Viaje } from "@/types/viaje";

export const metadata: Metadata = {
  title: "Guía de estilo · OTC Travel Club",
  robots: { index: false, follow: false },
};

const colores = [
  {
    nombre: "Crema",
    hex: "#F9ECE5",
    uso: "Fondo",
    muestra: "bg-crema text-selva",
  },
  {
    nombre: "Selva",
    hex: "#0C2B21",
    uso: "Logo y texto",
    muestra: "bg-selva text-crema",
  },
  {
    nombre: "Sol",
    hex: "#F2A93B",
    uso: "Ruta del logo y botones",
    muestra: "bg-sol text-selva",
  },
];

const contrastes = [
  { par: "Selva sobre Crema", valor: "13,1 : 1", estado: "AAA · Texto" },
  { par: "Selva sobre Sol", valor: "7,6 : 1", estado: "AAA · Botones" },
  { par: "Crema sobre Selva", valor: "13,1 : 1", estado: "AAA · Fotos pendientes, hover" },
  { par: "Crema sobre Sol", valor: "1,7 : 1", estado: "Prohibido" },
  { par: "Sol sobre Crema", valor: "1,7 : 1", estado: "Prohibido como texto" },
];

const pesos = [
  { nombre: "ExtraBold 800", uso: "Títulos", clase: "font-extrabold" },
  { nombre: "SemiBold 600", uso: "Botones", clase: "font-semibold" },
  { nombre: "Regular 400", uso: "Texto", clase: "font-normal" },
];

const tamaños = [
  { clase: "text-5xl", px: "60 px", uso: "Título de portada (compu)" },
  { clase: "text-4xl", px: "48 px", uso: "Título 1 (compu)" },
  { clase: "text-3xl", px: "36 px", uso: "Título 1 (celular)" },
  { clase: "text-2xl", px: "30 px", uso: "Título 2" },
  { clase: "text-xl", px: "24 px", uso: "Título 3" },
  { clase: "text-lg", px: "20 px", uso: "Botones, texto destacado" },
  { clase: "text-base", px: "18 px", uso: "Texto (mínimo)" },
];

// Ejemplos de diseño (datos del brief + precios de formato). NO son viajes reales.
const base: Viaje = {
  slug: "ejemplo",
  linea: "Viajes nacionales",
  destino: "Bariloche",
  noches: 7,
  salida: "2027-03-14",
  lugares: 20,
  precio: { monto: null, moneda: "ARS" },
};

const ejemplosTarjeta: { nota: string; viaje: Viaje }[] = [
  { nota: "Normal · precio pendiente", viaje: base },
  {
    nota: "Quedan pocos lugares · precio en pesos (formato)",
    viaje: { ...base, lugares: 4, precio: { monto: 1234567, moneda: "ARS" } },
  },
  {
    nota: "Completo",
    viaje: { ...base, lugares: 0 },
  },
  {
    nota: "Viaje de un día",
    viaje: {
      ...base,
      linea: "Experiencias en CABA",
      destino: "[Experiencia de ejemplo]",
      noches: 0,
    },
  },
  {
    nota: "Internacional · precio en dólares (formato)",
    viaje: {
      ...base,
      linea: "Viajes internacionales",
      destino: "[Destino de ejemplo]",
      precio: { monto: 1234, moneda: "USD" },
    },
  },
];

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6 border-t-2 border-selva pt-10">
      <Titulo nivel={2}>{titulo}</Titulo>
      {children}
    </section>
  );
}

export default function EstiloPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-4 py-12 md:px-8 md:py-16">
      <header className="flex flex-col gap-4">
        <p className="text-lg font-semibold">OTC Travel Club · página interna</p>
        <Titulo nivel={1}>Guía de estilo</Titulo>
        <p className="max-w-2xl">
          Colores, tipografía, tamaños y componentes base de la web. Todo sale
          de <code className="font-semibold">docs/brief.md</code>.
        </p>
      </header>

      <Seccion titulo="Colores">
        <p>Solo estos tres. No hay grises, blancos ni otros tonos.</p>
        <ul className="grid gap-4 md:grid-cols-3">
          {colores.map((c) => (
            <li
              key={c.nombre}
              className="overflow-hidden rounded-3xl border-2 border-selva"
            >
              <div
                className={`flex h-32 items-end p-5 text-xl font-extrabold ${c.muestra}`}
              >
                {c.nombre}
              </div>
              <div className="flex flex-col gap-1 bg-crema p-5">
                <span className="font-semibold">{c.hex}</span>
                <span>{c.uso}</span>
              </div>
            </li>
          ))}
        </ul>

        <Titulo nivel={3}>Contraste</Titulo>
        <ul className="flex flex-col divide-y-2 divide-selva rounded-3xl border-2 border-selva">
          {contrastes.map((c) => (
            <li
              key={c.par}
              className="flex flex-col gap-1 px-5 py-4 md:flex-row md:items-center md:justify-between"
            >
              <span className="font-semibold">{c.par}</span>
              <span>
                {c.valor} · {c.estado}
              </span>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Tipografía">
        <p>Plus Jakarta Sans, en tres pesos.</p>
        <ul className="flex flex-col gap-4">
          {pesos.map((p) => (
            <li key={p.nombre} className="flex flex-col gap-1">
              <span className={`text-2xl ${p.clase}`}>
                Bariloche, 7 noches, salida 14/3
              </span>
              <span>
                {p.nombre} · {p.uso}
              </span>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Tamaños">
        <p>
          El texto más chico mide 18 px. Las clases de Tailwind más chicas
          (text-sm, text-xs) no existen en este proyecto.
        </p>
        <ul className="flex flex-col gap-5">
          {tamaños.map((t) => (
            <li key={t.clase} className="flex flex-col gap-1">
              <span className={`${t.clase} font-extrabold`}>Escribinos por WhatsApp</span>
              <span>
                {t.px} · {t.uso} · <code>{t.clase}</code>
              </span>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Títulos">
        <div className="flex flex-col gap-4">
          <Titulo nivel={1}>Título 1 · Viajes nacionales</Titulo>
          <Titulo nivel={2}>Título 2 · Días de campo y escapadas</Titulo>
          <Titulo nivel={3}>Título 3 · Experiencias en CABA</Titulo>
        </div>
      </Seccion>

      <Seccion titulo="Botones">
        <p>
          56 px de alto como mínimo. En cada pantalla hay una sola acción
          principal (botón Sol). El secundario se usa poco.
        </p>
        <div className="flex flex-col items-start gap-4">
          <Boton href="#">Ver este viaje</Boton>
          <Boton variante="secundario" href="#">
            Que me llamen
          </Boton>
          <Boton disabled>Botón desactivado</Boton>
          <div className="w-full max-w-sm">
            <Boton href="#" anchoCompleto>
              Quiero este viaje
            </Boton>
          </div>
        </div>
      </Seccion>

      <Seccion titulo="Tarjeta de viaje">
        <p>
          Toda la tarjeta se puede tocar; la única acción es &quot;Ver este
          viaje&quot;. Estos son ejemplos de diseño, no viajes reales.
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ejemplosTarjeta.map(({ nota, viaje }) => (
            <div key={nota} className="flex flex-col gap-3">
              <p className="font-semibold">{nota}</p>
              <TarjetaViaje viaje={viaje} href="#" />
            </div>
          ))}
        </div>
      </Seccion>
    </main>
  );
}
