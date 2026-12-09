"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Boton } from "@/components/Boton";
import { borrarViaje } from "../acciones";

function BotonConfirmar() {
  const { pending } = useFormStatus();
  return (
    <Boton type="submit" disabled={pending}>
      {pending ? "Borrando…" : "Sí, borrar para siempre"}
    </Boton>
  );
}

/** Borrar en dos pasos: primero se pregunta, porque no se puede deshacer. */
export function BorrarViaje({ id, destino }: { id: string; destino: string }) {
  const [confirmando, setConfirmando] = useState(false);

  return (
    <section
      aria-labelledby="t-borrar"
      className="mt-14 flex flex-col gap-4 rounded-3xl border-2 border-dashed border-selva p-6"
    >
      <h2 id="t-borrar" className="text-xl font-extrabold">
        Borrar este viaje
      </h2>

      {!confirmando ? (
        <>
          <p>
            Si solo querés sacarlo de la web, no lo borres: destildá <strong className="font-semibold">Publicado</strong> y
            guardá.
          </p>
          <Boton type="button" variante="secundario" className="self-start" onClick={() => setConfirmando(true)}>
            Borrar este viaje
          </Boton>
        </>
      ) : (
        <form action={borrarViaje} className="flex flex-col gap-4">
          <input type="hidden" name="id" value={id} />
          <p role="alert" className="text-lg font-semibold">
            ¿Seguro que querés borrar {destino}? Se borra para siempre, con su foto. No se puede deshacer.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <BotonConfirmar />
            <Boton type="button" variante="secundario" onClick={() => setConfirmando(false)}>
              No, dejarlo
            </Boton>
          </div>
        </form>
      )}
    </section>
  );
}
