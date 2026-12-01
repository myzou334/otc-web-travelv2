import type { ReactNode } from "react";

type Nivel = 1 | 2 | 3;
type Tamaño = Nivel | "portada";

const tamaños: Record<Tamaño, string> = {
  portada: "text-2xl min-[400px]:text-3xl sm:text-4xl lg:text-5xl", // 30 → 36 → 48 → 60 px
  1: "text-3xl md:text-4xl", // 36 → 48 px
  2: "text-2xl", // 30 px
  3: "text-xl", // 24 px
};

type Props = {
  /** Nivel semántico (h1, h2, h3). */
  nivel?: Nivel;
  /** Tamaño visual, si tiene que diferir del nivel. Por defecto = nivel. */
  tamaño?: Tamaño;
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Títulos en Plus Jakarta Sans ExtraBold. El color se hereda (Selva por defecto). */
export function Titulo({ nivel = 2, tamaño, children, className = "", id }: Props) {
  const Etiqueta = `h${nivel}` as const;
  return (
    <Etiqueta
      id={id}
      className={`font-extrabold text-balance ${tamaños[tamaño ?? nivel]} ${className}`}
    >
      {children}
    </Etiqueta>
  );
}
