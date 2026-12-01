import type { ReactNode } from "react";

type Nivel = 1 | 2 | 3;

const tamaños: Record<Nivel, string> = {
  1: "text-3xl md:text-4xl", // 36 → 48 px
  2: "text-2xl", // 30 px
  3: "text-xl", // 24 px
};

type Props = {
  nivel?: Nivel;
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Títulos en Plus Jakarta Sans ExtraBold, color Selva. */
export function Titulo({ nivel = 2, children, className = "", id }: Props) {
  const Etiqueta = `h${nivel}` as const;
  return (
    <Etiqueta
      id={id}
      className={`font-extrabold text-balance text-selva ${tamaños[nivel]} ${className}`}
    >
      {children}
    </Etiqueta>
  );
}
