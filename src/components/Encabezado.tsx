import Link from "next/link";

/**
 * Barra superior con el logo.
 * Logo final pendiente del cliente: por ahora es el texto "OTC Travel Club".
 * No dibujar un logo nuevo.
 */
export function Encabezado() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center px-4 py-4 md:px-8">
      <Link
        href="/"
        className="text-xl font-extrabold tracking-tight"
        aria-label="OTC Travel Club, ir al inicio"
      >
        OTC Travel Club
      </Link>
    </header>
  );
}
