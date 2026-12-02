import { Suspense } from "react";
import { Titulo } from "@/components/Titulo";
import { adminActual } from "@/lib/supabase/servidor";
import type { CamposViaje } from "../../acciones";
import { Barra, Cargando, SinAcceso } from "../../Barra";
import { FormViaje } from "../FormViaje";

const vacio: CamposViaje = {
  id: "",
  destino: "",
  linea: "",
  slug: "",
  salida: "",
  regreso: "",
  noches: "",
  lugares: "",
  precioMonto: "",
  precioMoneda: "ARS",
  salidaDesde: "",
  incluye: "",
  noIncluye: "",
  itinerario: "",
  fotoActual: "",
  fotoAlt: "",
  publicado: false,
};

export default function NuevoViaje() {
  return (
    <Suspense fallback={<Cargando />}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const admin = await adminActual();
  if (!admin) return <SinAcceso />;
  return (
    <>
      <Barra email={admin.email} />
      <Titulo nivel={1} className="mb-8">
        Cargar un viaje nuevo
      </Titulo>
      <FormViaje inicial={vacio} />
    </>
  );
}
