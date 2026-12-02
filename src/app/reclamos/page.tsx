import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { PaginaLegal, Seccion } from "@/components/PaginaLegal";
import { linkWhatsAppTexto, WHATSAPP_NUMERO } from "@/lib/contacto";
import { datoOPendiente, EMPRESA, URL_DEFENSA_CONSUMIDOR } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Reclamos · OTC Travel Club",
};

/** Una acción principal: escribirnos. Defensa del Consumidor queda como link. */
export default function Reclamos() {
  return (
    <PaginaLegal
      titulo="Reclamos"
      bajada={<p>Si algo no salió como esperabas, contanos y lo resolvemos.</p>}
    >
      <Seccion titulo="Escribinos primero">
        <p>Mandanos tu nombre, el viaje y qué pasó. Te respondemos por el mismo medio.</p>
        <Boton
          href={linkWhatsAppTexto("Hola, quiero hacer un reclamo. Mi nombre es:  · Viaje:  · Qué pasó: ")}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start"
        >
          Escribinos por WhatsApp
          <span className="sr-only"> (se abre WhatsApp)</span>
        </Boton>
        {!WHATSAPP_NUMERO && <p className="font-semibold">[WhatsApp pendiente]</p>}
        <p>Mail: {datoOPendiente(EMPRESA.email, "Mail")}</p>
      </Seccion>

      <Seccion titulo="Defensa del Consumidor">
        <p>
          También podés iniciar un reclamo en la Ventanilla Federal Única de Defensa del
          Consumidor. Es gratis.
        </p>
        <p>Para el formulario te van a pedir nuestros datos:</p>
        <ul className="flex flex-col gap-1">
          <li>Nombre: {EMPRESA.nombre}</li>
          <li>Razón social: {datoOPendiente(EMPRESA.razonSocial, "Razón social")}</li>
          <li>CUIT: {datoOPendiente(EMPRESA.cuit, "CUIT")}</li>
          <li>Localidad: Ciudad Autónoma de Buenos Aires</li>
        </ul>
        <a
          href={URL_DEFENSA_CONSUMIDOR}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-2 underline-offset-4"
        >
          Ir a Defensa del Consumidor
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      </Seccion>
    </PaginaLegal>
  );
}
