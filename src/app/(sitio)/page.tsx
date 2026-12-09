import Image from "next/image";
import { TarjetaViaje } from "@/components/TarjetaViaje";
// Foto: Raphael Souza en Unsplash (Copacabana, Río de Janeiro). Licencia Unsplash.
import fotoHeader from "@/assets/fotos/header-copacabana.jpg";
import { Titulo } from "@/components/Titulo";
import { obtenerViajes } from "@/data/viajes";

export default async function Inicio() {
  const { viajes, sonEjemplo } = await obtenerViajes();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 md:gap-14 md:px-8">
      {/* Header: foto de playa + título. Sin buscador ni filtros. */}
      <section aria-labelledby="titulo-inicio" className="relative">
        {/* Foto de playa (Unsplash). Es la imagen principal: se precarga. */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-selva sm:aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={fotoHeader}
            alt="Palmeras y puesto de guardavidas en Copacabana al atardecer"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover object-center"
          />
          {/* Compu: degradé Selva desde arriba (detrás del texto) para que el
              texto crema se lea sobre cualquier foto. Deja limpia la mitad de abajo. */}
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-linear-to-b from-selva/90 via-selva/60 via-40% to-transparent to-70% md:block"
          />
        </div>

        {/* Celular: texto debajo de la foto, Selva sobre Crema.
            Compu: texto sobre la foto, arriba a la izquierda, en Crema. */}
        <div className="flex flex-col gap-1 pt-5 md:absolute md:left-10 md:top-10 md:gap-2 md:pt-0 md:text-crema lg:left-12 lg:top-12">
          <Titulo nivel={1} tamaño="portada" id="titulo-inicio" className="min-[360px]:whitespace-nowrap">
            ¿Viajamos juntos?
          </Titulo>
          <p className="text-base lg:text-lg">Elegí un viaje y escapate con nosotros.</p>
        </div>
      </section>

      {/* Viajes justo debajo del header */}
      <section aria-labelledby="titulo-salidas" className="flex flex-col gap-6">
        <Titulo nivel={2} id="titulo-salidas">
          Próximas salidas
        </Titulo>

        {sonEjemplo && (
          <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
            [Viajes de ejemplo · los reales los pasa el cliente]
          </p>
        )}

        {viajes.length === 0 && (
          <p className="text-lg">
            Estamos armando las próximas salidas. Escribinos por WhatsApp y te contamos.
          </p>
        )}

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {viajes.map((viaje) => (
            <li key={viaje.slug} className="row-span-4 grid grid-rows-subgrid gap-0">
              <TarjetaViaje viaje={viaje} />
            </li>
          ))}
        </ul>
      </section>

      <ComoFunciona />
    </main>
  );
}

/** Tres pasos, con datos y sin adjetivos. Sin botones: la acción de la pantalla son los viajes. */
function ComoFunciona() {
  const pasos = [
    {
      titulo: "Elegí tu viaje",
      texto: "Cada salida dice noches, fecha, lugares y precio por persona.",
    },
    {
      titulo: "Escribinos por WhatsApp",
      texto: "Te atiende una persona del club y te ayuda con la reserva.",
    },
    {
      titulo: "Viajá con el club",
      texto: "Salís en grupo, con otros viajeros del club.",
    },
  ];
  return (
    <section aria-labelledby="titulo-como" className="flex flex-col gap-6">
      <Titulo nivel={2} id="titulo-como">
        Cómo funciona
      </Titulo>
      <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
        {pasos.map((p, i) => (
          <li
            key={p.titulo}
            className="flex gap-4 rounded-2xl border border-linea bg-superficie p-5 shadow-tarjeta md:flex-col md:p-6"
          >
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sol text-xl font-extrabold"
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <Titulo nivel={3}>{p.titulo}</Titulo>
              <p>{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
