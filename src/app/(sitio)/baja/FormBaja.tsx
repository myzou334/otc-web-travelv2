"use client";

import { useActionState } from "react";
import { Boton } from "@/components/Boton";
import { darseDeBaja, type EstadoClub } from "@/components/club/acciones";

const inicial: EstadoClub = { estado: "inicial" };

export function FormBaja() {
  const [estado, enviar, enviando] = useActionState(darseDeBaja, inicial);

  if (estado.estado === "ok") {
    return (
      <div role="status" className="flex flex-col gap-3">
        <p className="text-xl font-extrabold">Listo, te dimos de baja.</p>
        <p>
          No te vamos a mandar más promociones a{" "}
          <strong className="font-semibold">{estado.email}</strong>.
        </p>
        {!estado.guardado && (
          <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
            [Aviso interno: Supabase no está configurado · la baja no se guardó]
          </p>
        )}
      </div>
    );
  }

  const error = estado.estado === "error" ? estado.error : undefined;

  return (
    <form action={enviar} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="email-baja" className="font-semibold">
          Tu mail
        </label>
        <input
          id="email-baja"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          defaultValue={estado.estado === "error" ? estado.email : ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "error-baja" : undefined}
          className="min-h-boton w-full rounded-2xl border-2 border-selva bg-crema px-4 py-3 text-lg aria-invalid:border-dashed aria-invalid:border-[3px]"
        />
        {error && (
          <p id="error-baja" role="alert" className="font-semibold">
            {error}
          </p>
        )}
      </div>
      <Boton type="submit" anchoCompleto disabled={enviando}>
        {enviando ? "Enviando…" : "Darme de baja"}
      </Boton>
    </form>
  );
}
