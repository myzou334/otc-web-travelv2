import Image from "next/image";
import { Boton } from "@/components/Boton";
import { FotoPendiente } from "@/components/Tarjeta";
import { Titulo } from "@/components/Titulo";
import { duracion, fechaCorta, precio } from "@/lib/formato";
import type { Linea, Viaje } from "@/types/viaje";

/** Con esta cantidad de lugares o menos, se marca "Quedan pocos". A confirmar con el cliente. */
export const LUGARES_POCOS = 5;

/** Etiqueta en singular para la tarjeta. */
const etiquetaLinea: Record<Linea, string> = {
  "Experiencias en CABA": "Experiencia en CABA",
  "Días de campo y escapadas": "Escapada",
  "Viajes nacionales": "Viaje nacional",
  "Viajes internacionales": "Viaje internacional",
  "Transporte y asistencia": "Transporte y asistencia",
};

/** Etiqueta compacta sobre la foto: una sola, en la esquina, y solo si hay aviso de cupo. */
const chip =
  "absolute left-3 top-3 rounded-full border-2 border-selva px-3 py-0.5 font-semibold leading-snug whitespace-nowrap";

type Props = {
  viaje: Viaje;
  /** A dónde lleva "Ver este viaje". Por defecto, /viajes/[slug]. */
  href?: string;
};

/**
 * Tarjeta de viaje (propuesta B · Ficha de datos).
 * Toda la tarjeta es tocable; la única acción es "Ver este viaje".
 */
export function TarjetaViaje({ viaje, href = `/viajes/${viaje.slug}` }: Props) {
  const dur = duracion(viaje.noches);
  const salida = fechaCorta(viaje.salida);
  const completo = viaje.lugares === 0;
  const pocos = !completo && viaje.lugares <= LUGARES_POCOS;

  const datos = [
    { valor: dur.valor, etiqueta: dur.etiqueta, resaltar: false },
    { valor: salida, etiqueta: "salida", resaltar: false },
    {
      valor: String(viaje.lugares),
      etiqueta: viaje.lugares === 1 ? "lugar" : "lugares",
      resaltar: pocos,
    },
  ];

  const resumen = `${viaje.destino}, ${dur.valor} ${dur.etiqueta}, salida ${salida}`;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-selva bg-crema has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-selva">
      {/* Foto + etiquetas */}
      <div className="relative">
        {viaje.foto ? (
          <div className="relative aspect-[4/3]">
            <Image
              src={viaje.foto.src}
              alt={viaje.foto.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <FotoPendiente />
        )}
        {pocos && (
          <span className={`${chip} bg-sol`}>
            {viaje.lugares === 1 ? "Queda 1 lugar" : `Quedan ${viaje.lugares} lugares`}
          </span>
        )}
        {completo && <span className={`${chip} bg-crema`}>Completo</span>}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col">
          <span className="font-semibold leading-tight">{etiquetaLinea[viaje.linea]}</span>
          <Titulo nivel={3} tamaño={2}>
            {viaje.destino}
          </Titulo>
        </div>

        <dl className="grid grid-cols-3 gap-2">
          {datos.map((d) => (
            <div
              key={d.etiqueta}
              className={`flex flex-col-reverse items-center rounded-2xl border-2 border-selva px-1 py-3 text-center ${d.resaltar ? "bg-sol" : ""}`}
            >
              <dt>{d.etiqueta}</dt>
              <dd className="text-xl font-extrabold">{d.valor}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-col gap-4 rounded-2xl bg-selva p-4 text-crema">
          <p className="flex flex-col">
            <span>Precio por persona</span>
            <span className="text-2xl font-extrabold">
              {precio(viaje.precio.monto, viaje.precio.moneda)}
            </span>
          </p>
          {/* El ::after estira el enlace a toda la tarjeta: se puede tocar en cualquier lado. */}
          <Boton
            href={href}
            anchoCompleto
            variante="primarioSobreSelva"
            className="after:absolute after:inset-0 after:content-['']"
          >
            Ver este viaje<span className="sr-only">: {resumen}</span>
          </Boton>
        </div>
      </div>
    </article>
  );
}
