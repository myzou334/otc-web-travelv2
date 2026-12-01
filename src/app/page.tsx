import Image from "next/image";
import { TarjetaViaje } from "@/components/TarjetaViaje";
// Foto: Raphael Souza en Unsplash (Copacabana, Río de Janeiro). Licencia Unsplash.
import fotoHeader from "@/assets/fotos/header-copacabana.jpg";
import { Titulo } from "@/components/Titulo";
import { VIAJES_SON_EJEMPLO, viajes } from "@/data/viajes";

export default function Inicio() {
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
        </div>

        {/* Bloque Selva sólido: el texto nunca depende de la foto para leerse. */}
        {/* En compu va arriba, sobre el cielo: no tapa el guardavidas ni el ciclista. */}
        <div className="relative mx-2 -mt-10 flex flex-col gap-2 rounded-3xl border-2 border-crema bg-selva px-4 py-6 text-crema sm:mx-4 md:absolute md:left-8 md:top-8 md:mx-0 md:mt-0 md:px-8 md:py-7">
          <Titulo nivel={1} tamaño="portada" id="titulo-inicio" className="min-[360px]:whitespace-nowrap">
            ¿Viajamos juntos?
          </Titulo>
          <p className="text-xl lg:text-2xl">Elegí un viaje y escapate con nosotros.</p>
        </div>
      </section>

      {/* Viajes justo debajo del header */}
      <section aria-labelledby="titulo-salidas" className="flex flex-col gap-6">
        <Titulo nivel={2} id="titulo-salidas">
          Próximas salidas
        </Titulo>

        {VIAJES_SON_EJEMPLO && (
          <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
            [Viajes de ejemplo · los reales los pasa el cliente]
          </p>
        )}

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {viajes.map((viaje) => (
            <li key={viaje.slug} className="flex">
              <TarjetaViaje viaje={viaje} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
