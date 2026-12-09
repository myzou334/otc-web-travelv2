import Image from "next/image";
import { ViewTransition } from "react";
import { estadoCupo } from "@/components/DatosViaje";
import { FotoPendiente } from "@/components/Tarjeta";
import type { Viaje } from "@/types/viaje";

/** Etiqueta compacta sobre la foto: una sola, en la esquina, y solo si hay aviso de cupo. */
const chip =
  "absolute left-3 top-3 z-10 rounded-full px-3 py-0.5 font-semibold leading-snug whitespace-nowrap shadow-tarjeta";

/**
 * Foto del viaje (o placeholder) con el aviso de cupo si corresponde.
 * La misma foto en la tarjeta y en el detalle comparte un <ViewTransition>:
 * al tocar la tarjeta, la foto "viaja" a su lugar en el detalle.
 */
export function FotoViaje({
  viaje,
  sizes,
  preload = false,
  zoomAlPasar = false,
  className = "",
}: {
  viaje: Viaje;
  sizes: string;
  preload?: boolean;
  /** En la tarjeta: zoom suave cuando el mouse pasa por encima (solo si no hay "reducir movimiento"). */
  zoomAlPasar?: boolean;
  className?: string;
}) {
  const { completo, pocos } = estadoCupo(viaje);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <ViewTransition name={`foto-${viaje.slug}`} share="morph" default="none">
        {viaje.foto ? (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={viaje.foto.src}
              alt={viaje.foto.alt}
              fill
              preload={preload}
              sizes={sizes}
              className={`object-cover ${
                zoomAlPasar
                  ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
                  : ""
              }`}
            />
          </div>
        ) : (
          <FotoPendiente />
        )}
      </ViewTransition>
      {pocos && (
        <span className={`${chip} bg-sol`}>
          {viaje.lugares === 1 ? "Queda 1 lugar" : `Quedan ${viaje.lugares} lugares`}
        </span>
      )}
      {completo && <span className={`${chip} bg-crema`}>Completo</span>}
    </div>
  );
}
