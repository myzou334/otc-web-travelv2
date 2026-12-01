"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Boton } from "@/components/Boton";
import { Titulo } from "@/components/Titulo";
import { pedirLlamado, type EstadoPedido } from "./acciones";

const inicial: EstadoPedido = { estado: "inicial" };

const claseCampo =
  "min-h-boton w-full rounded-2xl border-2 border-selva bg-crema px-4 py-3 text-lg " +
  "aria-invalid:border-dashed aria-invalid:border-[3px]";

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
        <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
          [Aviso interno: el pedido todavía no se guarda · se conecta en la Etapa 6]
        </p>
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
  const valores = estado.estado === "error" ? estado.valores : { nombre: "", telefono: "" };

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
        {errores.nombre && (
          <p id="error-nombre" role="alert" className="font-semibold">
            {errores.nombre}
          </p>
        )}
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
        {errores.telefono && (
          <p id="error-telefono" role="alert" className="font-semibold">
            {errores.telefono}
          </p>
        )}
      </div>

      <Boton type="submit" anchoCompleto disabled={enviando}>
        {enviando ? "Enviando…" : "Que me llamen"}
      </Boton>
    </form>
  );
}
