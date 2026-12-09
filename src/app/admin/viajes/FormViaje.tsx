"use client";

import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { Boton } from "@/components/Boton";
import { guardarViaje, type CamposViaje, type EstadoViaje } from "../acciones";

const LINEAS = [
  "Experiencias en CABA",
  "Días de campo y escapadas",
  "Viajes nacionales",
  "Viajes internacionales",
  "Transporte y asistencia",
];

const clase =
  "min-h-boton w-full rounded-2xl border-2 border-selva bg-crema px-4 py-3 text-lg " +
  "aria-invalid:border-dashed aria-invalid:border-[3px]";

function Campo({
  id,
  etiqueta,
  ayuda,
  error,
  enGrilla = false,
  children,
}: {
  id: string;
  etiqueta: string;
  ayuda?: string;
  error?: string;
  /**
   * Dentro de la grilla de 2 columnas: 3 filas (etiqueta · campo · error) en subgrid,
   * así los campos de una misma fila quedan alineados aunque uno tenga ayuda y el otro no.
   */
  enGrilla?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={enGrilla ? "row-span-3 grid grid-rows-subgrid gap-2" : "flex flex-col gap-2"}>
      <label htmlFor={id} className="flex flex-col">
        <span className="font-semibold">{etiqueta}</span>
        {ayuda && <span id={`${id}-ayuda`}>{ayuda}</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="font-semibold">
          {error}
        </p>
      ) : (
        enGrilla && <span aria-hidden />
      )}
    </div>
  );
}

/** Props comunes de accesibilidad para cada campo. */
function a11y(id: string, error?: string, ayuda?: boolean) {
  const describe = [ayuda ? `${id}-ayuda` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return {
    id,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describe || undefined,
  } as const;
}

export function FormViaje({ inicial }: { inicial: CamposViaje }) {
  const [estado, enviar, enviando] = useActionState<EstadoViaje, FormData>(guardarViaje, {});
  const v = estado.valores ?? inicial;
  const e = estado.errores ?? {};

  return (
    <form action={enviar} noValidate className="flex flex-col gap-8">
      <input type="hidden" name="id" value={v.id} />
      <input type="hidden" name="fotoActual" value={v.fotoActual} />

      {e.general && (
        <p role="alert" className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
          {e.general}
        </p>
      )}

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-4 text-2xl font-extrabold">Lo principal</legend>

        <Campo id="destino" etiqueta="Destino" ayuda="Como lo va a ver la gente. Ej.: Bariloche" error={e.destino}>
          <input {...a11y("destino", e.destino, true)} type="text" defaultValue={v.destino} className={clase} />
        </Campo>

        <Campo id="linea" etiqueta="Tipo de viaje" error={e.linea}>
          <select {...a11y("linea", e.linea)} defaultValue={v.linea} className={clase}>
            <option value="">Elegí uno…</option>
            {LINEAS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </Campo>

        <div className="grid gap-6 sm:grid-cols-2">
          <Campo enGrilla id="salida" etiqueta="Fecha de salida" error={e.salida}>
            <input {...a11y("salida", e.salida)} type="date" defaultValue={v.salida} className={clase} />
          </Campo>
          <Campo enGrilla id="regreso" etiqueta="Fecha de regreso" ayuda="Vacío si vuelve el mismo día" error={e.regreso}>
            <input {...a11y("regreso", e.regreso, true)} type="date" defaultValue={v.regreso} className={clase} />
          </Campo>
          <Campo enGrilla id="noches" etiqueta="Noches" ayuda="0 si es de un día" error={e.noches}>
            <input {...a11y("noches", e.noches, true)} type="number" min={0} inputMode="numeric" defaultValue={v.noches} className={clase} />
          </Campo>
          <Campo enGrilla id="lugares" etiqueta="Lugares disponibles" ayuda="0 si está completo" error={e.lugares}>
            <input {...a11y("lugares", e.lugares, true)} type="number" min={0} inputMode="numeric" defaultValue={v.lugares} className={clase} />
          </Campo>
          <Campo enGrilla id="precioMonto" etiqueta="Precio por persona" ayuda="Solo números, sin puntos. Vacío si todavía no está" error={e.precioMonto}>
            <input {...a11y("precioMonto", e.precioMonto, true)} type="text" inputMode="numeric" defaultValue={v.precioMonto} className={clase} />
          </Campo>
          <Campo enGrilla id="precioMoneda" etiqueta="Moneda" error={e.precioMoneda}>
            <select {...a11y("precioMoneda", e.precioMoneda)} defaultValue={v.precioMoneda} className={clase}>
              <option value="ARS">Pesos ($)</option>
              <option value="USD">Dólares (US$)</option>
            </select>
          </Campo>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-4 w-full border-t-2 border-selva pt-8 text-2xl font-extrabold">Foto</legend>
        {v.fotoActual && (
          /* eslint-disable-next-line @next/next/no-img-element -- vista previa simple en el panel */
          <img src={v.fotoActual} alt="Foto actual del viaje" className="max-h-64 w-fit rounded-2xl border-2 border-selva" />
        )}
        <Campo
          id="foto"
          etiqueta={v.fotoActual ? "Cambiar la foto" : "Subir una foto"}
          ayuda="JPG, PNG o WEBP, hasta 5 MB. Que sea real (nada hecho con IA) y sin el Obelisco."
          error={e.foto}
        >
          <input {...a11y("foto", e.foto, true)} type="file" accept="image/jpeg,image/png,image/webp" className={`${clase} file:mr-4 file:rounded-full file:border-2 file:border-selva file:bg-sol file:px-4 file:py-1 file:font-semibold`} />
        </Campo>
        <Campo id="fotoAlt" etiqueta="Qué se ve en la foto" ayuda="Para quien no puede verla. Ej.: Lago Nahuel Huapi con montañas nevadas" error={e.fotoAlt}>
          <input {...a11y("fotoAlt", e.fotoAlt, true)} type="text" defaultValue={v.fotoAlt} className={clase} />
        </Campo>
      </fieldset>

      <fieldset className="flex flex-col gap-6">
        <legend className="mb-4 w-full border-t-2 border-selva pt-8 text-2xl font-extrabold">Detalle</legend>
        <Campo id="salidaDesde" etiqueta="Sale desde" ayuda="Ej.: Terminal de Retiro, CABA" error={e.salidaDesde}>
          <input {...a11y("salidaDesde", e.salidaDesde, true)} type="text" defaultValue={v.salidaDesde} className={clase} />
        </Campo>
        <Campo id="incluye" etiqueta="Qué incluye" ayuda="Una cosa por línea" error={e.incluye}>
          <textarea {...a11y("incluye", e.incluye, true)} rows={5} defaultValue={v.incluye} className={clase} />
        </Campo>
        <Campo id="noIncluye" etiqueta="Qué no incluye" ayuda="Una cosa por línea" error={e.noIncluye}>
          <textarea {...a11y("noIncluye", e.noIncluye, true)} rows={4} defaultValue={v.noIncluye} className={clase} />
        </Campo>
        <Campo id="itinerario" etiqueta="Día por día" ayuda='Una línea por día. Ej.: "Día 1: Llegada y city tour"' error={e.itinerario}>
          <textarea {...a11y("itinerario", e.itinerario, true)} rows={6} defaultValue={v.itinerario} className={clase} />
        </Campo>
        <Campo id="slug" etiqueta="Dirección web" ayuda="Se arma sola con el destino. Cambiala solo si hay dos viajes al mismo lugar (ej.: bariloche-marzo)" error={e.slug}>
          <input {...a11y("slug", e.slug, true)} type="text" defaultValue={v.slug} className={clase} />
        </Campo>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 w-full border-t-2 border-selva pt-8 text-2xl font-extrabold">Publicación</legend>
        <label className="flex min-h-boton cursor-pointer items-center gap-4">
          <input type="checkbox" name="publicado" value="si" defaultChecked={v.publicado} className="peer sr-only" />
          <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border-2 border-selva bg-crema text-crema peer-checked:bg-selva peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-selva [&>svg]:invisible peer-checked:[&>svg]:visible"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span>
            <span className="font-semibold">Publicado</span>: se ve en la web. Destildalo para sacarlo sin borrarlo.
          </span>
        </label>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Boton type="submit" disabled={enviando}>
          {enviando ? "Guardando…" : "Guardar viaje"}
        </Boton>
        <Link href="/admin" className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4">
          Volver sin guardar
        </Link>
      </div>
    </form>
  );
}
