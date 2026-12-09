import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Boton } from "@/components/Boton";
import { DatosViaje, etiquetaLinea } from "@/components/DatosViaje";
import { FotoViaje } from "@/components/FotoViaje";
import { Titulo } from "@/components/Titulo";
import { obtenerViaje, slugsDeViajes } from "@/data/viajes";
import { linkWhatsApp, WHATSAPP_NUMERO } from "@/lib/contacto";
import { duracion, fechaLarga, precio } from "@/lib/formato";
import type { Viaje } from "@/types/viaje";

/*
 * La página entera depende del viaje: preferimos mostrarla completa de una vez
 * (sigue siendo HTML generado de antemano) antes que un esqueleto que después se llena.
 * Revisar en la Etapa 8 (velocidad).
 */
export const instant = false;

/** Una página por viaje, generada de antemano. */
export function generateStaticParams() {
  return slugsDeViajes();
}

export async function generateMetadata({
  params,
}: PageProps<"/viajes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const viaje = await obtenerViaje(slug);
  if (!viaje) return {};
  const dur = duracion(viaje.noches);
  return {
    title: `${viaje.destino} · OTC Travel Club`,
    description: `${viaje.destino}, ${dur.valor} ${dur.etiqueta}, salida ${fechaLarga(viaje.salida)}. Precio por persona. Escribinos por WhatsApp.`,
  };
}

/* ---------- Piezas de la página ---------- */

/** Placeholder visible para datos que todavía no pasó el cliente. */
function Pendiente({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border-2 border-dashed border-selva px-5 py-3 font-semibold">
      [{children}]
    </p>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-linea pt-8">
      <Titulo nivel={2} tamaño={3}>
        {titulo}
      </Titulo>
      {children}
    </section>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-selva" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Precio por persona. La moneda se aclara siempre. */
function Precio({ viaje, grande = false }: { viaje: Viaje; grande?: boolean }) {
  return (
    <p className="flex flex-col">
      <span className="leading-tight">Precio por persona</span>
      <span className={`font-extrabold leading-tight ${grande ? "text-3xl" : "text-xl"}`}>
        {precio(viaje.precio.monto, viaje.precio.moneda)}
      </span>
    </p>
  );
}

/*
 * "Quiero este viaje": la ÚNICA acción de la pantalla.
 * Abre WhatsApp con el mensaje precargado (viaje + fecha). Segundo toque desde la tarjeta.
 */
function BotonQuiero({ viaje }: { viaje: Viaje }) {
  return (
    <Boton
      href={linkWhatsApp(viaje)}
      target="_blank"
      rel="noopener noreferrer"
      anchoCompleto
    >
      Quiero este viaje
      <span className="sr-only"> (se abre WhatsApp)</span>
    </Boton>
  );
}

/** Mientras no esté el número del cliente, se avisa de forma visible. */
function AvisoWhatsAppPendiente() {
  if (WHATSAPP_NUMERO) return null;
  return <p className="text-center font-semibold">[WhatsApp pendiente]</p>;
}

/** Alternativa secundaria, chica, debajo del botón: lleva al formulario. */
function LinkQueMeLlamen({ slug }: { slug: string }) {
  return (
    <Link
      href={`/viajes/${slug}/que-me-llamen`}
      className="inline-flex min-h-11 items-center self-center font-semibold underline decoration-2 underline-offset-4"
    >
      Prefiero que me llamen
    </Link>
  );
}

/* ---------- Página ---------- */

export default async function DetalleViaje({ params }: PageProps<"/viajes/[slug]">) {
  const { slug } = await params;
  const viaje = await obtenerViaje(slug);
  if (!viaje) notFound();

  const esDeUnDia = viaje.noches === 0;

  return (
    <>
      {/* El lugar para la barra fija lo deja el <body> (ver layout) */}
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-16 md:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-4"
        >
          ← Todos los viajes
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
          {/* Columna principal */}
          <article className="flex flex-col gap-8">
            <FotoViaje
              viaje={viaje}
              preload
              sizes="(min-width: 1024px) 700px, 100vw"
              className="rounded-2xl shadow-tarjeta"
            />

            <header className="flex flex-col gap-5">
              <div className="flex flex-col">
                <span className="leading-tight">{etiquetaLinea[viaje.linea]}</span>
                <Titulo nivel={1}>{viaje.destino}</Titulo>
              </div>
              <DatosViaje viaje={viaje} grande />
            </header>

            <Bloque titulo="El viaje">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col">
                  <dt className="font-semibold">Sale desde</dt>
                  <dd>{viaje.salidaDesde ?? "[Lugar de salida pendiente]"}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-semibold">Salida</dt>
                  <dd>{fechaLarga(viaje.salida)}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-semibold">Regreso</dt>
                  <dd>
                    {esDeUnDia
                      ? "El mismo día"
                      : viaje.regreso
                        ? fechaLarga(viaje.regreso)
                        : "[Fecha de regreso pendiente]"}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-semibold">Lugares disponibles</dt>
                  <dd>{viaje.lugares === 0 ? "Completo" : viaje.lugares}</dd>
                </div>
              </dl>
            </Bloque>

            <Bloque titulo="Qué incluye">
              {viaje.incluye?.length ? (
                <Lista items={viaje.incluye} />
              ) : (
                <Pendiente>Qué incluye: pendiente del cliente</Pendiente>
              )}
            </Bloque>

            <Bloque titulo="Qué no incluye">
              {viaje.noIncluye?.length ? (
                <Lista items={viaje.noIncluye} />
              ) : (
                <Pendiente>Qué no incluye: pendiente del cliente</Pendiente>
              )}
            </Bloque>

            <Bloque titulo={esDeUnDia ? "Cómo es el día" : "Día por día"}>
              {viaje.itinerario?.length ? (
                <ol className="flex flex-col gap-4">
                  {viaje.itinerario.map((paso) => (
                    <li key={paso.dia} className="flex flex-col">
                      <span className="font-semibold">{paso.dia}</span>
                      <span>{paso.texto}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <Pendiente>Itinerario: pendiente del cliente</Pendiente>
              )}
            </Bloque>

            {/* Celular: la alternativa "que me llamen" va al final del contenido */}
            <div className="flex flex-col items-center gap-2 lg:hidden">
              <AvisoWhatsAppPendiente />
              <LinkQueMeLlamen slug={viaje.slug} />
            </div>
          </article>

          {/* Compu: precio y botón a la vista mientras se lee */}
          <aside className="hidden lg:sticky lg:top-28 lg:flex lg:flex-col lg:gap-5 lg:rounded-2xl lg:border lg:border-linea lg:bg-superficie lg:p-6 lg:shadow-tarjeta">
            <Precio viaje={viaje} grande />
            <BotonQuiero viaje={viaje} />
            <AvisoWhatsAppPendiente />
            <LinkQueMeLlamen slug={viaje.slug} />
          </aside>
        </div>
      </main>

      {/* Celular y tablet: barra fija abajo con el precio y el botón */}
      <div className="barra-fija fixed inset-x-0 bottom-0 z-10 border-t border-linea bg-superficie shadow-[0_-6px_20px_rgb(12_43_33/0.08)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-xl flex-col gap-2">
          <p className="flex flex-wrap items-baseline justify-between gap-x-3">
            <span>Precio por persona</span>
            <span className="text-xl font-extrabold">
              {precio(viaje.precio.monto, viaje.precio.moneda)}
            </span>
          </p>
          <BotonQuiero viaje={viaje} />
        </div>
      </div>
    </>
  );
}
