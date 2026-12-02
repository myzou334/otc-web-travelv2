import Link from "next/link";
import type { ReactNode } from "react";
import { Titulo } from "@/components/Titulo";

/** Placeholder visible para texto o datos que todavía no pasó el cliente. */
export function Pendiente({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
      [{children}]
    </p>
  );
}

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t-2 border-selva pt-8">
      <Titulo nivel={2} tamaño={3}>
        {titulo}
      </Titulo>
      {children}
    </section>
  );
}

/** Estructura común de condiciones, reclamos y arrepentimiento. */
export function PaginaLegal({
  titulo,
  bajada,
  children,
}: {
  titulo: string;
  bajada: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pb-16">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-4"
      >
        ← Todos los viajes
      </Link>
      <header className="flex flex-col gap-3">
        <Titulo nivel={1}>{titulo}</Titulo>
        <div className="text-lg">{bajada}</div>
      </header>
      {children}
    </main>
  );
}
