import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "primario" | "secundario";

const base =
  "inline-flex min-h-boton items-center justify-center gap-2 rounded-full border-2 border-selva " +
  "px-8 py-3 text-lg font-semibold text-selva transition-colors " +
  "hover:bg-selva hover:text-crema " +
  "disabled:cursor-not-allowed disabled:border-dashed disabled:bg-crema disabled:text-selva";

const variantes: Record<Variante, string> = {
  // Fondo Sol, texto Selva (7,6:1). Borde Selva porque Sol sobre Crema
  // da solo 1,7:1 y el botón tiene que distinguirse del fondo.
  // Nunca texto crema sobre sol.
  primario: "bg-sol",
  // Para una acción secundaria: no compite con el primario.
  secundario: "bg-crema",
};

type PropsComunes = {
  variante?: Variante;
  anchoCompleto?: boolean;
  children: ReactNode;
  className?: string;
};

type PropsBoton = PropsComunes &
  Omit<ComponentProps<"button">, keyof PropsComunes> & { href?: undefined };

type PropsEnlace = PropsComunes &
  Omit<ComponentProps<typeof Link>, keyof PropsComunes> & { href: string };

/**
 * Botón grande (56 px de alto mínimo, texto 20 px SemiBold).
 * Con `href` se comporta como enlace; sin `href`, como <button>.
 */
export function Boton(props: PropsBoton | PropsEnlace) {
  const {
    variante = "primario",
    anchoCompleto = false,
    className = "",
    children,
    ...resto
  } = props;

  const clases = [
    base,
    variantes[variante],
    anchoCompleto ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (resto.href !== undefined) {
    return (
      <Link {...(resto as Omit<PropsEnlace, keyof PropsComunes>)} className={clases}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      {...(resto as Omit<PropsBoton, keyof PropsComunes>)}
      className={clases}
    >
      {children}
    </button>
  );
}
