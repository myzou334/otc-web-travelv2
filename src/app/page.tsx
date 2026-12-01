import { TarjetaViaje } from "@/components/TarjetaViaje";
import { Titulo } from "@/components/Titulo";
import { VIAJES_SON_EJEMPLO, viajes } from "@/data/viajes";

export default function Inicio() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 md:gap-14 md:px-8">
      {/* Header: foto de playa + título. Sin buscador ni filtros. */}
      <section aria-labelledby="titulo-inicio" className="relative">
        {/* Foto de playa pendiente (Unsplash). Va con next/image cuando llegue. */}
        <div
          role="img"
          aria-label="Foto de playa pendiente"
          className="flex aspect-[16/10] items-start justify-end rounded-3xl bg-selva p-5 text-lg font-semibold text-crema sm:aspect-[16/9] md:aspect-[21/9]"
        >
          [Foto de playa pendiente · Unsplash]
        </div>

        {/* Bloque Selva sólido: el texto nunca depende de la foto para leerse. */}
        <div className="relative mx-4 -mt-10 flex flex-col gap-2 rounded-3xl border-2 border-crema bg-selva p-6 text-crema md:absolute md:bottom-8 md:left-8 md:mx-0 md:mt-0 md:max-w-xl md:p-8">
          <Titulo nivel={1} id="titulo-inicio">
            Viajes, escapadas y experiencias
          </Titulo>
          <p className="text-lg">
            Salidas grupales y atención personalizada por WhatsApp.
          </p>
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
