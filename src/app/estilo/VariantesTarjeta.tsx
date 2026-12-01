import { Boton } from "@/components/Boton";
import { FotoPendiente } from "@/components/Tarjeta";
import { Titulo } from "@/components/Titulo";

/*
 * Tres propuestas de tarjeta de viaje para elegir (Etapa 1).
 * La elegida pasa a ser `TarjetaViaje` en la Etapa 2; las otras se borran.
 * Datos de ejemplo tomados del brief — no es un viaje real.
 */

const ejemplo = {
  linea: "Viaje nacional",
  destino: "Bariloche",
  noches: 7,
  salida: "14/3",
  lugares: 20,
  precio: "[Precio pendiente]",
};

/* ---------- Íconos simples (trazo Selva, decorativos) ---------- */

function IconoLuna() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

function IconoCalendario() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

function IconoPersonas() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
    </svg>
  );
}

/* ---------- A · Foto protagonista ---------- */

export function TarjetaA() {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema">
      <div className="relative">
        <FotoPendiente />
        <span className="absolute left-4 top-4 rounded-full border-2 border-selva bg-crema px-4 py-1 font-semibold">
          {ejemplo.linea}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6">
        <Titulo nivel={3} tamaño={2}>
          {ejemplo.destino}
        </Titulo>
        <ul className="flex flex-col gap-3">
          <li className="flex items-center gap-3">
            <IconoLuna /> {ejemplo.noches} noches
          </li>
          <li className="flex items-center gap-3">
            <IconoCalendario /> Salida {ejemplo.salida}
          </li>
          <li className="flex items-center gap-3">
            <IconoPersonas /> {ejemplo.lugares} lugares
          </li>
        </ul>
        <div className="mt-auto flex flex-col gap-4 border-t-2 border-selva pt-5">
          <p className="flex flex-col">
            <span>Precio por persona</span>
            <span className="text-2xl font-extrabold">{ejemplo.precio}</span>
          </p>
          <Boton href="#" anchoCompleto>
            Ver este viaje
          </Boton>
        </div>
      </div>
    </article>
  );
}

/* ---------- B · Ficha de datos ---------- */

export function TarjetaB() {
  const datos = [
    { valor: ejemplo.noches, etiqueta: "noches" },
    { valor: ejemplo.salida, etiqueta: "salida" },
    { valor: ejemplo.lugares, etiqueta: "lugares" },
  ];
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema">
      <FotoPendiente />
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-1">
          <span className="font-semibold">{ejemplo.linea}</span>
          <Titulo nivel={3} tamaño={2}>
            {ejemplo.destino}
          </Titulo>
        </div>
        <dl className="grid grid-cols-3 gap-2">
          {datos.map((d) => (
            <div
              key={d.etiqueta}
              className="flex flex-col-reverse items-center rounded-2xl border-2 border-selva px-1 py-3 text-center"
            >
              <dt>{d.etiqueta}</dt>
              <dd className="text-xl font-extrabold">{d.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex flex-col gap-4 rounded-2xl bg-selva p-4 text-crema">
          <p className="flex flex-col">
            <span>Precio por persona</span>
            <span className="text-2xl font-extrabold">{ejemplo.precio}</span>
          </p>
          <Boton href="#" anchoCompleto variante="primarioSobreSelva">
            Ver este viaje
          </Boton>
        </div>
      </div>
    </article>
  );
}

/* ---------- C · Pasaje ---------- */

export function TarjetaC() {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema">
      <FotoPendiente />
      <div className="flex flex-col gap-4 p-6">
        <span className="font-semibold">{ejemplo.linea}</span>
        <Titulo nivel={3} tamaño={2}>
          {ejemplo.destino}
        </Titulo>
        {/* Ruta curva en Sol: guiño a la ruta del logo (decorativa) */}
        <svg aria-hidden viewBox="0 0 200 24" className="h-6 w-40" fill="none">
          <path d="M4 18 C 50 -2, 110 34, 196 8" stroke="var(--color-sol)" strokeWidth={4} strokeLinecap="round" strokeDasharray="2 10" />
        </svg>
        <p className="flex flex-wrap gap-x-2 text-lg">
          <span className="whitespace-nowrap">
            <span className="font-extrabold">{ejemplo.noches}</span> noches ·
          </span>
          <span className="whitespace-nowrap">
            salida <span className="font-extrabold">{ejemplo.salida}</span> ·
          </span>
          <span className="whitespace-nowrap">
            <span className="font-extrabold">{ejemplo.lugares}</span> lugares
          </span>
        </p>
      </div>

      {/* Troquel del pasaje */}
      <div className="relative" aria-hidden>
        <div className="mx-6 border-t-2 border-dashed border-selva" />
        <span className="absolute -left-4 -top-4 size-8 rounded-full border-2 border-selva bg-crema" />
        <span className="absolute -right-4 -top-4 size-8 rounded-full border-2 border-selva bg-crema" />
      </div>

      <div className="mt-auto flex flex-col gap-4 p-6">
        <p className="flex flex-col">
          <span>Precio por persona</span>
          <span className="text-2xl font-extrabold">{ejemplo.precio}</span>
        </p>
        <Boton href="#" anchoCompleto>
          Ver este viaje
        </Boton>
      </div>
    </article>
  );
}
