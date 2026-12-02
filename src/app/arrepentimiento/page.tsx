import type { Metadata } from "next";
import { Boton } from "@/components/Boton";
import { PaginaLegal, Pendiente, Seccion } from "@/components/PaginaLegal";
import { linkWhatsAppTexto, WHATSAPP_NUMERO } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Botón de arrepentimiento · OTC Travel Club",
};

/*
 * Botón de arrepentimiento (Res. 424/2020 SCI). Acceso directo desde el pie de todas
 * las páginas, sin registro previo. El mecanismo y los textos los confirma el asesor legal.
 */
export default function Arrepentimiento() {
  return (
    <PaginaLegal
      titulo="Botón de arrepentimiento"
      bajada={<p>Si contrataste un servicio y querés cancelarlo, pedilo acá. No hace falta registrarte.</p>}
    >
      <Pendiente>Plazo para arrepentirse, condiciones y excepciones: texto legal pendiente</Pendiente>

      <Seccion titulo="Cómo pedirlo">
        <p>Mandanos tu nombre, tu DNI y el viaje que contrataste. Te confirmamos que lo recibimos.</p>
        <Boton
          href={linkWhatsAppTexto(
            "Hola, quiero usar el botón de arrepentimiento. Nombre:  · DNI:  · Viaje y fecha: ",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start"
        >
          Pedir la cancelación por WhatsApp
          <span className="sr-only"> (se abre WhatsApp)</span>
        </Boton>
        {!WHATSAPP_NUMERO && <p className="font-semibold">[WhatsApp pendiente]</p>}
        <Pendiente>
          Mecanismo a confirmar con el asesor legal: puede requerir un formulario propio y un
          código de confirmación
        </Pendiente>
      </Seccion>
    </PaginaLegal>
  );
}
