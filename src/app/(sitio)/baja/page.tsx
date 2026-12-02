import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { FormBaja } from "./FormBaja";

export const metadata: Metadata = {
  title: "Darme de baja · OTC Travel Club",
  robots: { index: false },
};

/** Baja de promociones por mail (Ley 25.326). Una sola acción. */
export default function Baja() {
  return (
    <PaginaLegal
      titulo="Darme de baja"
      bajada={<p>Escribí tu mail y dejamos de mandarte promociones.</p>}
    >
      <div className="max-w-xl">
        <FormBaja />
      </div>
    </PaginaLegal>
  );
}
