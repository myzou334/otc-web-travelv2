import { adminActual, clienteConSesion } from "@/lib/supabase/servidor";

/** Lista de mails activos (sin baja) en CSV, para Excel o para la herramienta de mails. */
export async function GET() {
  if (!(await adminActual())) return new Response("Sin permiso", { status: 401 });

  const supabase = await clienteConSesion();
  const { data, error } = await supabase
    .from("suscriptores")
    .select("email, nombre, origen, consentimiento")
    .is("baja", null)
    .order("consentimiento");
  if (error) return new Response("No se pudo armar la lista", { status: 500 });

  const celda = (s: string | null) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const filas = [
    "email;nombre;origen;fecha_consentimiento",
    ...(data ?? []).map((s) => [s.email, s.nombre, s.origen, s.consentimiento].map(celda).join(";")),
  ];

  // BOM + punto y coma: Excel en castellano lo abre bien con acentos.
  return new Response("﻿" + filas.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="suscriptores-otc.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
