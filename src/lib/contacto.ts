import { fechaLarga } from "@/lib/formato";
import type { Viaje } from "@/types/viaje";

/*
 * ⚠️ ÚNICO lugar donde va el número de WhatsApp Business.
 * PENDIENTE DEL CLIENTE. Formato internacional sin "+", espacios ni guiones:
 * Argentina = 54 + 9 + código de área sin 0 + número sin 15.
 * Ejemplo (NO real): "5491112345678".
 * Mientras sea null, el botón abre WhatsApp para elegir el contacto
 * y la página muestra "[WhatsApp pendiente]".
 */
export const WHATSAPP_NUMERO: string | null = null;

/**
 * Sirve para viajes y para experiencias de un día:
 * "Hola, quiero anotarme: Bariloche, salida domingo 14 de marzo de 2027. ¿Me pasan más info?"
 * "Hola, quiero anotarme: Noche de tango, viernes 12 de febrero de 2027. ¿Me pasan más info?"
 */
export function mensajeWhatsApp(viaje: Viaje): string {
  const fecha = fechaLarga(viaje.salida).toLowerCase();
  const cuando = viaje.noches === 0 ? fecha : `salida ${fecha}`;
  return `Hola, quiero anotarme: ${viaje.destino}, ${cuando}. ¿Me pasan más info?`;
}

/** Link que abre WhatsApp (app en el celular, web en la compu) con un mensaje escrito. */
export function linkWhatsAppTexto(mensaje: string): string {
  const texto = encodeURIComponent(mensaje);
  return WHATSAPP_NUMERO
    ? `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`
    : `https://wa.me/?text=${texto}`;
}

/** WhatsApp con el mensaje del viaje (viaje + fecha). */
export function linkWhatsApp(viaje: Viaje): string {
  return linkWhatsAppTexto(mensajeWhatsApp(viaje));
}
