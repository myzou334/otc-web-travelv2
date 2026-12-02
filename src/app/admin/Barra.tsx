import Link from "next/link";
import type { ReactNode } from "react";
import { Titulo } from "@/components/Titulo";
import { supabaseConfigurado } from "@/lib/supabase/config";
import { salir } from "./acciones";

const claseLink =
  "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4";

/** Barra superior del panel: título, ver la web y cerrar sesión. */
export function Barra({ email }: { email?: string }) {
  return (
    <header className="mb-10 flex flex-col gap-3 border-b-2 border-selva pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col">
        <span className="text-xl font-extrabold">OTC Travel Club · Panel</span>
        {email && <span>Entraste como {email}</span>}
      </div>
      <div className="flex flex-wrap items-center gap-x-6">
        <Link href="/" target="_blank" className={claseLink}>
          Ver la web
        </Link>
        <form action={salir}>
          <button type="submit" className={`${claseLink} cursor-pointer`}>
            Cerrar sesión
          </button>
        </form>
      </div>
    </header>
  );
}

/** Mensajes de estado del panel (sin permiso, falta configurar). */
export function AvisoPanel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <Titulo nivel={1}>{titulo}</Titulo>
      <div className="flex flex-col gap-3 text-lg">{children}</div>
    </section>
  );
}

/** Cuando no hay admin: o falta configurar Supabase, o la sesión no es de un admin. */
export function SinAcceso() {
  if (!supabaseConfigurado) {
    return (
      <AvisoPanel titulo="Falta configurar Supabase">
        <p>Los pasos están en docs/SUPABASE.md.</p>
      </AvisoPanel>
    );
  }
  return (
    <AvisoPanel titulo="Sin permiso">
      <p>Este usuario no tiene permiso para usar el panel.</p>
      <form action={salir}>
        <button type="submit" className={`${claseLink} cursor-pointer`}>
          Cerrar sesión y entrar con otro usuario
        </button>
      </form>
    </AvisoPanel>
  );
}

export function Cargando() {
  return <p className="text-lg font-semibold">Cargando…</p>;
}
