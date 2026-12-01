import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Titulo } from "@/components/Titulo";
import { buscarViaje, viajes } from "@/data/viajes";
import { fechaLarga } from "@/lib/formato";
import { FormQueMeLlamen } from "./FormQueMeLlamen";

/* Igual que el detalle: se muestra completa de una vez. Revisar en la Etapa 7. */
export const instant = false;

export function generateStaticParams() {
  return viajes.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/viajes/[slug]/que-me-llamen">): Promise<Metadata> {
  const { slug } = await params;
  const viaje = buscarViaje(slug);
  return {
    title: viaje ? `Que me llamen · ${viaje.destino} · OTC Travel Club` : "OTC Travel Club",
    robots: { index: false },
  };
}

/** "Que me llamen": una sola acción en la pantalla (dejar nombre y teléfono). */
export default async function QueMeLlamen({
  params,
}: PageProps<"/viajes/[slug]/que-me-llamen">) {
  const { slug } = await params;
  const viaje = buscarViaje(slug);
  if (!viaje) notFound();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 pb-16">
      <Link
        href={`/viajes/${viaje.slug}`}
        className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-4"
      >
        ← Volver al viaje
      </Link>

      <header className="flex flex-col gap-2">
        <Titulo nivel={1}>Te llamamos</Titulo>
        <p className="text-lg">
          Por <strong className="font-semibold">{viaje.destino}</strong>,{" "}
          {viaje.noches === 0 ? "" : "salida "}
          {fechaLarga(viaje.salida).toLowerCase()}. Dejanos tu nombre y teléfono.
        </p>
      </header>

      <FormQueMeLlamen slug={viaje.slug} destino={viaje.destino} />
    </main>
  );
}
