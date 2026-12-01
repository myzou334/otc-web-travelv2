import type { ReactNode } from "react";

type Props = {
  /** Imagen de arriba (o un placeholder). Opcional. */
  imagen?: ReactNode;
  children: ReactNode;
  /** La única acción de la tarjeta, abajo de todo. */
  accion?: ReactNode;
  className?: string;
};

/**
 * Contenedor base: fondo Crema, borde Selva, esquinas redondeadas.
 * Una tarjeta tiene, como mucho, UNA acción.
 */
export function Tarjeta({ imagen, children, accion, className = "" }: Props) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema ${className}`}
    >
      {imagen}
      <div className="flex flex-1 flex-col gap-4 p-6">
        {children}
        {accion && <div className="mt-auto pt-2">{accion}</div>}
      </div>
    </article>
  );
}

/** Placeholder visible para fotos que todavía no llegaron. */
export function FotoPendiente({ texto = "Foto pendiente" }: { texto?: string }) {
  return (
    <div
      role="img"
      aria-label={texto}
      className="flex aspect-[4/3] items-center justify-center bg-selva p-6 text-center text-lg font-semibold text-crema"
    >
      [{texto}]
    </div>
  );
}
