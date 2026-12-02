"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Boton } from "@/components/Boton";
import { Titulo } from "@/components/Titulo";
import { pedirLlamado, type EstadoPedido } from "./acciones";

const inicial: EstadoPedido = { estado: "inicial" };
const vacio = { nombre: "", telefono: "", email: "", promociones: false };

const claseCampo =
  "min-h-boton w-full rounded-2xl border-2 border-selva bg-crema px-4 py-3 text-lg " +
  "aria-invalid:border-dashed aria-invalid:border-[3px]";

function Error({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} role="alert" className="font-semibold">
      {texto}
    </p>
  );
}

export function FormQueMeLlamen({ slug, destino }: { slug: string; destino: string }) {
  // La acción se pasa tal cual (sin .bind en cada render: eso generaba un bucle).
  // El viaje viaja como campo oculto del formulario.
  const [estado, enviar, enviando] = useActionState(pedirLlamado, inicial);

  if (estado.estado === "ok") {
    return (
      <div role="status" className="flex flex-col gap-4">
        <Titulo nivel={2}>Listo, {estado.nombre}.</Titulo>
        <p className="text-lg">
          Te llamamos al <strong className="font-semibold">{estado.telefono}</strong> por{" "}
          {destino}.
        </p>
        {estado.promociones && (
          <p className="text-lg">
            Las promociones del club te llegan a{" "}
            <strong className="font-semibold">{estado.email}</strong>. Te podés dar de baja
            cuando quieras.
          </p>
        )}
        {!estado.guardado && (
          <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
            [Aviso interno: Supabase no está configurado · el pedido no se guardó]
          </p>
        )}
        <Link
          href="/"
          className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-4"
        >
          Ver más viajes
        </Link>
      </div>
    );
  }

  const errores = estado.estado === "error" ? estado.errores : {};
  const valores = estado.estado === "error" ? estado.valores : vacio;

  return (
    <form action={enviar} noValidate className="flex flex-col gap-6">
      <input type="hidden" name="slug" value={slug} />

      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className="font-semibold">
          Tu nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          defaultValue={valores.nombre}
          aria-invalid={errores.nombre ? true : undefined}
          aria-describedby={errores.nombre ? "error-nombre" : undefined}
          className={claseCampo}
        />
        <Error id="error-nombre" texto={errores.nombre} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="telefono" className="flex flex-col">
          <span className="font-semibold">Tu teléfono, con código de área</span>
          <span id="ayuda-telefono">Por ejemplo: 11 5555 5555</span>
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          defaultValue={valores.telefono}
          aria-invalid={errores.telefono ? true : undefined}
          aria-describedby={errores.telefono ? "ayuda-telefono error-telefono" : "ayuda-telefono"}
          className={claseCampo}
        />
        <Error id="error-telefono" texto={errores.telefono} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="flex flex-col">
          <span className="font-semibold">Tu mail (opcional)</span>
          <span id="ayuda-email">Gmail, Hotmail o el que uses</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          defaultValue={valores.email}
          aria-invalid={errores.email ? true : undefined}
          aria-describedby={errores.email ? "ayuda-email error-email" : "ayuda-email"}
          className={claseCampo}
        />
        <Error id="error-email" texto={errores.email} />
      </div>

      {/* Consentimiento (Ley 25.326): desmarcada por defecto. Toda la fila se puede tocar. */}
      <label className="flex min-h-boton cursor-pointer items-center gap-4">
        <input
          type="checkbox"
          name="promociones"
          value="si"
          defaultChecked={valores.promociones}
          className="peer sr-only"
        />
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border-2 border-selva bg-crema text-crema peer-checked:bg-selva peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-selva [&>svg]:invisible peer-checked:[&>svg]:visible"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span>Quiero recibir promociones de OTC Travel Club por mail</span>
      </label>

      <Error id="error-general" texto={errores.general} />

      <Boton type="submit" anchoCompleto disabled={enviando}>
        {enviando ? "Enviando…" : "Que me llamen"}
      </Boton>
    </form>
  );
}
