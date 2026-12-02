import type { Metadata } from "next";
import Link from "next/link";
import { PaginaLegal, Pendiente, Seccion } from "@/components/PaginaLegal";
import { datoOPendiente, EMPRESA } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Condiciones de contratación · OTC Travel Club",
};

/*
 * Solo hechos del brief. Todo texto legal queda PENDIENTE: lo redacta o valida
 * el asesor legal del cliente. No inventar plazos, porcentajes ni penalidades.
 */
export default function Condiciones() {
  return (
    <PaginaLegal
      titulo="Condiciones de contratación"
      bajada={<p>Lo que tenés que saber antes de reservar.</p>}
    >
      <Pendiente>Texto legal completo: a redactar y validar con el asesor legal del cliente</Pendiente>

      <Seccion titulo="Quiénes somos">
        <p>
          {EMPRESA.nombre} vende y organiza viajes, eventos y experiencias. Somos una agencia con
          local virtual, con sede en CABA.
        </p>
        <ul className="flex flex-col gap-1">
          <li>Razón social: {datoOPendiente(EMPRESA.razonSocial, "Razón social")}</li>
          <li>CUIT: {datoOPendiente(EMPRESA.cuit, "CUIT")}</li>
          <li>Legajo de agencia de viajes: {datoOPendiente(EMPRESA.legajo, "Legajo")}</li>
          <li>Domicilio: {datoOPendiente(EMPRESA.domicilio, "Domicilio")}</li>
        </ul>
      </Seccion>

      <Seccion titulo="Cómo se reserva">
        <p>
          No hay pago online. La reserva se cierra por WhatsApp o, si preferís, te llamamos
          nosotros.
        </p>
      </Seccion>

      <Seccion titulo="Precios">
        <p>Todos los precios son por persona. Cada viaje indica si está en pesos o en dólares.</p>
        <Pendiente>Vigencia de los precios y qué incluyen: pendiente</Pendiente>
      </Seccion>

      <Seccion titulo="Quién presta los servicios">
        <p>
          El transporte, el alojamiento y las excursiones los prestan proveedores con los que
          tenemos contrato.
        </p>
        <Pendiente>Responsabilidades de la agencia y de los proveedores: texto legal pendiente</Pendiente>
      </Seccion>

      <Seccion titulo="Pagos y señas">
        <Pendiente>Formas de pago, seña y saldo: pendiente</Pendiente>
      </Seccion>

      <Seccion titulo="Cancelaciones y cambios">
        <Pendiente>Plazos, cargos y devoluciones: texto legal pendiente</Pendiente>
        <p>
          Si contrataste y querés cancelar, también podés usar el{" "}
          <Link href="/arrepentimiento" className="font-semibold underline decoration-2 underline-offset-4">
            botón de arrepentimiento
          </Link>
          .
        </p>
      </Seccion>

      <Seccion titulo="Documentación para viajar">
        <Pendiente>DNI, pasaporte, permisos y asistencia al viajero: pendiente</Pendiente>
      </Seccion>

      <Seccion titulo="Tus datos personales">
        <p>
          Si nos dejás tu nombre, teléfono o mail, los usamos para responderte. Si elegís recibir
          promociones, te las mandamos por mail y te podés dar de baja cuando quieras.
        </p>
        <Pendiente>Aviso legal de protección de datos (Ley 25.326): texto legal pendiente</Pendiente>
      </Seccion>
    </PaginaLegal>
  );
}
