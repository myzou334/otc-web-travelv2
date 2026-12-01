import Image from "next/image";
import { estadoCupo } from "@/components/DatosViaje";
import { FotoPendiente } from "@/components/Tarjeta";
import type { Viaje } from "@/types/viaje";

/** Etiqueta compacta sobre la foto: una sola, en la esquina, y solo si hay aviso de cupo. */
const chip =
  "absolute left-3 top-3 rounded-full border-2 border-selva px-3 py-0.5 font-semibold leading-snug whitespace-nowrap";

/** Foto del viaje (o placeholder) con el aviso de cupo si corresponde. */
export function FotoViaje({
  viaje,
  sizes,
  preload = false,
  className = "",
}: {
  viaje: Viaje;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const { completo, pocos } = estadoCupo(viaje);
  return (
    <div className={`relative ${className}`}>
      {viaje.foto ? (
        <div className="relative aspect-[4/3]">
          <Image
            src={viaje.foto.src}
            alt={viaje.foto.alt}
            fill
            preload={preload}
            sizes={sizes}
            className="object-cover"
          />
        </div>
      ) : (
        <FotoPendiente />
      )}
      {pocos && (
        <span className={`${chip} bg-sol`}>
          {viaje.lugares === 1 ? "Queda 1 lugar" : `Quedan ${viaje.lugares} lugares`}
        </span>
      )}
      {completo && <span className={`${chip} bg-crema`}>Completo</span>}
    </div>
  );
}
