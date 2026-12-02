"use client";

import { useActionState } from "react";
import { Boton } from "@/components/Boton";
import { ingresar, type EstadoIngreso } from "../acciones";

const clase =
  "min-h-boton w-full rounded-2xl border-2 border-selva bg-crema px-4 py-3 text-lg";

export function FormIngresar() {
  const [estado, enviar, enviando] = useActionState<EstadoIngreso, FormData>(ingresar, {});

  return (
    <form action={enviar} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-semibold">
          Tu mail
        </label>
        <input id="email" name="email" type="email" autoComplete="username" defaultValue={estado.email} className={clase} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="clave" className="font-semibold">
          Tu contraseña
        </label>
        <input id="clave" name="clave" type="password" autoComplete="current-password" className={clase} />
      </div>
      {estado.error && (
        <p role="alert" className="font-semibold">
          {estado.error}
        </p>
      )}
      <Boton type="submit" anchoCompleto disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </Boton>
    </form>
  );
}
