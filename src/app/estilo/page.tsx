import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { FotoPendiente, Tarjeta } from "@/components/Tarjeta";
import { Titulo } from "@/components/Titulo";
import { TarjetaA, TarjetaB, TarjetaC } from "./VariantesTarjeta";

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
  { clase: "text-4xl", px: "48 px", uso: "Título 1 (compu)" },
  { clase: "text-3xl", px: "36 px", uso: "Título 1 (celular)" },
  { clase: "text-2xl", px: "30 px", uso: "Título 2" },
  { clase: "text-xl", px: "24 px", uso: "Título 3" },
  { clase: "text-lg", px: "20 px", uso: "Botones, texto destacado" },
  { clase: "text-base", px: "18 px", uso: "Texto (mínimo)" },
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

      <Seccion titulo="Tarjeta de viaje · 3 propuestas">
        <p>
          Elegí una (o pedí una mezcla). Mismo viaje de ejemplo en las tres; no
          es un viaje real.
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(
            [
              ["A · Foto protagonista", "Etiqueta de la línea sobre la foto, datos con íconos.", TarjetaA],
              ["B · Ficha de datos", "Noches, salida y lugares en grande; precio en bloque Selva.", TarjetaB],
              ["C · Pasaje", "Forma de pasaje con troquel y la ruta curva en Sol.", TarjetaC],
            ] as const
          ).map(([nombre, nota, Componente]) => (
            <div key={nombre} className="flex flex-col gap-3">
              <Titulo nivel={3}>{nombre}</Titulo>
              <p>{nota}</p>
              <Componente />
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Tarjeta base (actual)">
        <p>
          Una tarjeta, una acción. Este es un ejemplo de diseño, no un viaje
          real.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Tarjeta
            imagen={<FotoPendiente />}
            accion={
              <Boton href="#" anchoCompleto>
                Ver este viaje
              </Boton>
            }
          >
            <Titulo nivel={3}>Bariloche</Titulo>
            <ul className="flex flex-col gap-1">
              <li>7 noches</li>
              <li>Salida 14/3</li>
              <li>20 lugares</li>
            </ul>
            <p className="flex flex-col">
              <span>Precio por persona</span>
              <span className="text-xl font-extrabold">[Precio pendiente]</span>
            </p>
          </Tarjeta>
        </div>
      </Seccion>
    </main>
  );
}
