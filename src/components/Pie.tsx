import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FormClub } from "@/components/club/FormClub";
import { WHATSAPP_NUMERO } from "@/lib/contacto";
import { datoOPendiente, EMPRESA, URL_DEFENSA_CONSUMIDOR } from "@/lib/empresa";

const claseLink =
  "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-sol";

function Columna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-extrabold">{titulo}</h2>
      {children}
    </div>
  );
}

/**
 * Pie de todas las páginas: "Sumate al club" + datos de la empresa + condiciones y reclamos.
 * Fondo Selva, texto Crema (13,1:1).
 */
export function Pie() {
  return (
    <footer className="mt-auto bg-selva text-crema [&_:focus-visible]:outline-crema">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 md:px-8 md:py-16">
        {/* Sumate al club */}
        <section aria-labelledby="titulo-club" className="flex flex-col gap-4 md:max-w-2xl">
          <h2 id="titulo-club" className="text-2xl font-extrabold">
            Sumate al club
          </h2>
          <p>
            Dejanos tu mail y te avisamos de las próximas salidas y promociones. Te podés dar de
            baja cuando quieras.
          </p>
          <FormClub />
        </section>

        <div className="grid gap-10 border-t-2 border-crema pt-10 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <h2>
              <Image
                src="/marca/otc-logo-negativo.svg"
                alt={EMPRESA.nombre}
                width={242}
                height={84}
                className="h-14 w-auto"
              />
            </h2>
            <dl className="flex flex-col gap-1">
              <div>
                <dt className="inline">Razón social: </dt>
                <dd className="inline">{datoOPendiente(EMPRESA.razonSocial, "Razón social")}</dd>
              </div>
              <div>
                <dt className="inline">CUIT: </dt>
                <dd className="inline">{datoOPendiente(EMPRESA.cuit, "CUIT")}</dd>
              </div>
              <div>
                <dt className="inline">Legajo agencia de viajes: </dt>
                <dd className="inline">{datoOPendiente(EMPRESA.legajo, "Legajo")}</dd>
              </div>
              <div>
                <dt className="inline">Domicilio: </dt>
                <dd className="inline">{datoOPendiente(EMPRESA.domicilio, "Domicilio")}</dd>
              </div>
            </dl>
          </div>

          <Columna titulo="Contacto">
            <p>WhatsApp: {WHATSAPP_NUMERO ? `+${WHATSAPP_NUMERO}` : "[WhatsApp pendiente]"}</p>
            <p>Mail: {datoOPendiente(EMPRESA.email, "Mail")}</p>
            <p>Atendemos desde CABA, viajes en el país y al exterior.</p>
          </Columna>

          <Columna titulo="Información legal">
            <ul className="flex flex-col">
              <li>
                <Link href="/condiciones" className={claseLink}>
                  Condiciones de contratación
                </Link>
              </li>
              <li>
                <Link href="/arrepentimiento" className={claseLink}>
                  Botón de arrepentimiento
                </Link>
              </li>
              <li>
                <Link href="/reclamos" className={claseLink}>
                  Reclamos
                </Link>
              </li>
              <li>
                <Link href="/baja" className={claseLink}>
                  Darme de baja de las promociones
                </Link>
              </li>
              <li>
                <a
                  href={URL_DEFENSA_CONSUMIDOR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={claseLink}
                >
                  Defensa del Consumidor: hacer un reclamo
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
            </ul>
          </Columna>
        </div>
      </div>
    </footer>
  );
}
