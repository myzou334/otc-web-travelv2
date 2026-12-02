import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Titulo } from "@/components/Titulo";
import type { FilaViaje } from "@/data/viajes";
import { itinerarioATexto } from "@/lib/admin";
import { adminActual, clienteConSesion } from "@/lib/supabase/servidor";
import type { CamposViaje } from "../../acciones";
import { Barra, Cargando, SinAcceso } from "../../Barra";
import { FormViaje } from "../FormViaje";

function aCampos(f: FilaViaje): CamposViaje {
  return {
    id: f.id,
    destino: f.destino,
    linea: f.linea,
    slug: f.slug,
    salida: f.salida,
    regreso: f.regreso ?? "",
    noches: String(f.noches),
    lugares: String(f.lugares),
    precioMonto: f.precio_monto === null ? "" : String(Number(f.precio_monto)),
    precioMoneda: f.precio_moneda,
    salidaDesde: f.salida_desde ?? "",
    incluye: f.incluye.join("\n"),
    noIncluye: f.no_incluye.join("\n"),
    itinerario: itinerarioATexto(f.itinerario),
    fotoActual: f.foto_url ?? "",
    fotoAlt: f.foto_alt ?? "",
    publicado: f.publicado,
  };
}

export default function EditarViaje({ params }: PageProps<"/admin/viajes/[id]">) {
  return (
    <Suspense fallback={<Cargando />}>
      <Contenido params={params} />
    </Suspense>
  );
}

async function Contenido({ params }: { params: PageProps<"/admin/viajes/[id]">["params"] }) {
  const admin = await adminActual();
  if (!admin) return <SinAcceso />;

  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();

  const supabase = await clienteConSesion();
  const { data } = await supabase.from("viajes").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const fila = data as FilaViaje;

  return (
    <>
      <Barra email={admin.email} />
      <Titulo nivel={1} className="mb-8">
        Editar: {fila.destino}
      </Titulo>
      <FormViaje inicial={aCampos(fila)} />
    </>
  );
}
