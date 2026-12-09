import { duracion, fechaCorta } from "@/lib/formato";
import type { Linea, Viaje } from "@/types/viaje";

/** Con esta cantidad de lugares o menos, se marca "Quedan pocos". A confirmar con el cliente. */
export const LUGARES_POCOS = 5;

/** Etiqueta en singular de cada línea de producto. */
export const etiquetaLinea: Record<Linea, string> = {
  "Experiencias en CABA": "Experiencia en CABA",
  "Días de campo y escapadas": "Escapada",
  "Viajes nacionales": "Viaje nacional",
  "Viajes internacionales": "Viaje internacional",
  "Transporte y asistencia": "Transporte y asistencia",
};

export function estadoCupo(viaje: Viaje) {
  const completo = viaje.lugares === 0;
  const pocos = !completo && viaje.lugares <= LUGARES_POCOS;
  return { completo, pocos };
}

/** Las tres cajitas: noches (o día) · salida · lugares. */
export function DatosViaje({
  viaje,
  grande = false,
}: {
  viaje: Viaje;
  /** En el detalle, números más grandes. */
  grande?: boolean;
}) {
  const dur = duracion(viaje.noches);
  const { pocos } = estadoCupo(viaje);

  const datos = [
    { valor: dur.valor, etiqueta: dur.etiqueta, resaltar: false },
    { valor: fechaCorta(viaje.salida), etiqueta: "salida", resaltar: false },
    {
      valor: String(viaje.lugares),
      etiqueta: viaje.lugares === 1 ? "lugar" : "lugares",
      resaltar: pocos,
    },
  ];

  return (
    <dl className={`grid grid-cols-3 ${grande ? "gap-3" : "gap-2"}`}>
      {datos.map((d) => (
        <div
          key={d.etiqueta}
          className={`flex flex-col-reverse items-center rounded-xl px-1 text-center ${
            grande ? "border border-linea py-4" : "py-3"
          } ${d.resaltar ? "bg-sol" : grande ? "bg-superficie" : "bg-crema"}`}
        >
          <dt>{d.etiqueta}</dt>
          <dd className={`font-extrabold ${grande ? "text-2xl" : "text-xl"}`}>{d.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
