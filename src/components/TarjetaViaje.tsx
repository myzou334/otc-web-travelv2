import { Boton } from "@/components/Boton";
import { DatosViaje, etiquetaLinea } from "@/components/DatosViaje";
import { FotoViaje } from "@/components/FotoViaje";
import { Titulo } from "@/components/Titulo";
import { duracion, fechaCorta, precio } from "@/lib/formato";
import type { Viaje } from "@/types/viaje";

type Props = {
  viaje: Viaje;
  /** A dónde lleva "Ver este viaje". Por defecto, /viajes/[slug]. */
  href?: string;
};

/**
 * Tarjeta de viaje (propuesta B · Ficha de datos).
 * Toda la tarjeta es tocable; la única acción es "Ver este viaje".
 */
export function TarjetaViaje({ viaje, href = `/viajes/${viaje.slug}` }: Props) {
  const dur = duracion(viaje.noches);
  const resumen = `${viaje.destino}, ${dur.valor} ${dur.etiqueta}, salida ${fechaCorta(viaje.salida)}`;

  return (
    /*
     * 4 filas (foto · nombre · cajitas · precio) en subgrid: dentro de una grilla
     * con `grid-rows-subgrid row-span-4`, las tarjetas de la misma fila comparten
     * la altura de cada parte. Un nombre de 2 renglones no desacomoda las cajitas.
     */
    /*
     * Superficie clara + línea fina + sombra suave (tonos de apoyo del manual).
     * Al pasar el mouse sube apenas; al tocarla se "hunde". Nada se mueve con "reducir movimiento".
     */
    <article className="group relative row-span-4 grid w-full grid-rows-subgrid gap-0 overflow-hidden rounded-2xl border border-linea bg-superficie shadow-tarjeta motion-safe:transition-[box-shadow,translate,scale] motion-safe:duration-200 motion-safe:ease-out hover:shadow-tarjeta-alta motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.985] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-selva">
      <FotoViaje
        viaje={viaje}
        zoomAlPasar
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-col px-5 pt-5">
        <span className="leading-tight">{etiquetaLinea[viaje.linea]}</span>
        <Titulo nivel={3} tamaño={2}>
          {viaje.destino}
        </Titulo>
      </div>

      <div className="px-5 pt-4">
        <DatosViaje viaje={viaje} />
      </div>

      <div className="flex flex-col justify-end px-5 pt-4 pb-5">
        <div className="flex flex-col gap-4 rounded-xl bg-selva p-4 text-crema">
          <p className="flex flex-col">
            <span>Precio por persona</span>
            <span className="text-2xl font-extrabold">
              {precio(viaje.precio.monto, viaje.precio.moneda)}
            </span>
          </p>
          {/* El ::after estira el enlace a toda la tarjeta: se puede tocar en cualquier lado. */}
          <Boton
            href={href}
            anchoCompleto
            variante="primarioSobreSelva"
            className="after:absolute after:inset-0 after:content-['']"
          >
            Ver este viaje<span className="sr-only">: {resumen}</span>
          </Boton>
        </div>
      </div>
    </article>
  );
}
