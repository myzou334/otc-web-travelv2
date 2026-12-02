"use client";

import { useActionState } from "react";
import { Boton } from "@/components/Boton";
import { sumarseAlClub, type EstadoClub } from "./acciones";

const inicial: EstadoClub = { estado: "inicial" };

/** Va sobre fondo Selva (pie): campo Crema, botón Sol. */
export function FormClub() {
  const [estado, enviar, enviando] = useActionState(sumarseAlClub, inicial);

  if (estado.estado === "ok") {
    return (
      <div role="status" className="flex flex-col gap-3">
        <p className="text-xl font-extrabold">Listo, ya sos parte del club.</p>
        <p>
          Las promociones te llegan a <strong className="font-semibold">{estado.email}</strong>.
          Te podés dar de baja cuando quieras.
        </p>
        {!estado.guardado && (
          <p className="rounded-2xl border-2 border-dashed border-crema px-5 py-3 font-semibold">
            [Aviso interno: Supabase no está configurado · el mail no se guardó]
          </p>
        )}
      </div>
    );
  }

  const error = estado.estado === "error" ? estado.error : undefined;

  return (
    <form action={enviar} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor="email-club" className="font-semibold">
          Tu mail
        </label>
        <input
          id="email-club"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          defaultValue={estado.estado === "error" ? estado.email : ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "error-club" : undefined}
          className="min-h-boton w-full rounded-2xl border-2 border-crema bg-crema px-4 py-3 text-lg text-selva aria-invalid:border-dashed aria-invalid:border-sol"
        />
        {error && (
          <p id="error-club" role="alert" className="font-semibold">
            {error}
          </p>
        )}
      </div>
      <Boton type="submit" variante="primarioSobreSelva" disabled={enviando} className="shrink-0">
        {enviando ? "Enviando…" : "Sumarme"}
      </Boton>
    </form>
  );
}
