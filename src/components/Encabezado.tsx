import Image from "next/image";
import Link from "next/link";

/**
 * Barra superior con el logo (vector copiado del PDF de identidad: public/marca/).
 * Queda fija arriba al bajar, como en las tiendas online. Una sola cosa: el logo lleva al inicio.
 * Tamaño mínimo del logo completo según el manual: 120 px de ancho.
 */
export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 border-b border-linea bg-crema">
      <div className="mx-auto flex w-full max-w-6xl items-center px-4 py-3 md:px-8">
        <Link href="/" aria-label="OTC Travel Club, ir al inicio" className="rounded-lg">
          <Image
            src="/marca/otc-logo.svg"
            alt="OTC Travel Club"
            width={542}
            height={155}
            preload
            className="h-11 w-auto md:h-13"
          />
        </Link>
      </div>
    </header>
  );
}
