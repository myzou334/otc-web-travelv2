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
    <article className="relative flex w-full flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-selva">
      <FotoViaje
        viaje={viaje}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col">
          <span className="leading-tight">{etiquetaLinea[viaje.linea]}</span>
          <Titulo nivel={3} tamaño={2}>
            {viaje.destino}
          </Titulo>
        </div>

        <DatosViaje viaje={viaje} />

        <div className="mt-auto flex flex-col gap-4 rounded-2xl bg-selva p-4 text-crema">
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
