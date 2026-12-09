import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";

/** Sitio público: encabezado con el logo arriba y pie legal abajo. (El panel /admin no los usa.) */
export default function LayoutSitio({ children }: LayoutProps<"/">) {
  return (
    <>
      <Encabezado />
      {/* Aire entre el encabezado fijo y el contenido de cada página */}
      <div className="flex flex-1 flex-col pt-6 md:pt-8">{children}</div>
      <Pie />
    </>
  );
}
