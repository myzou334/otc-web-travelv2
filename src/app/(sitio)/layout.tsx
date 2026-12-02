import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";

/** Sitio público: encabezado con el logo arriba y pie legal abajo. (El panel /admin no los usa.) */
export default function LayoutSitio({ children }: LayoutProps<"/">) {
  return (
    <>
      <Encabezado />
      {children}
      <Pie />
    </>
  );
}
