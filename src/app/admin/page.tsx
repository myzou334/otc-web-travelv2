import Link from "next/link";
import { Suspense } from "react";
import { Boton } from "@/components/Boton";
import { Titulo } from "@/components/Titulo";
import type { FilaViaje } from "@/data/viajes";
import { fechaHora } from "@/lib/admin";
import { fechaCorta, precio } from "@/lib/formato";
import { adminActual, clienteConSesion } from "@/lib/supabase/servidor";
import { marcarAtendido } from "./acciones";
import { Barra, Cargando, SinAcceso } from "./Barra";

type Pedido = {
  id: string;
  viaje_slug: string;
  viaje_destino: string;
  nombre: string;
  telefono: string;
  email: string | null;
  atendido: boolean;
  creado: string;
};

type Suscriptor = { email: string; nombre: string | null; origen: string; consentimiento: string };

const claseLink = "inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4";

/** El panel lee la sesión (cookies): va dentro de <Suspense>. */
export default function Panel({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<Cargando />}>
      <Tablero searchParams={searchParams} />
    </Suspense>
  );
}

async function Tablero({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const admin = await adminActual();
  if (!admin) return <SinAcceso />;

  const supabase = await clienteConSesion();
  const hoy = new Date().toISOString().slice(0, 10);
  const [viajes, pedidos, suscriptores] = await Promise.all([
    supabase.from("viajes").select("*").order("salida", { ascending: false }),
    supabase.from("pedidos").select("*").order("creado", { ascending: false }).limit(100),
    supabase
      .from("suscriptores")
      .select("email, nombre, origen, consentimiento", { count: "exact" })
      .is("baja", null)
      .order("consentimiento", { ascending: false })
      .limit(100),
  ]);

  const { guardado, borrado } = await searchParams;
  const listaViajes = (viajes.data ?? []) as FilaViaje[];
  const listaPedidos = (pedidos.data ?? []) as Pedido[];
  const listaSuscriptores = (suscriptores.data ?? []) as Suscriptor[];
  const pendientes = listaPedidos.filter((p) => !p.atendido).length;

  return (
    <>
      <Barra email={admin.email} />

      {typeof guardado === "string" && (
        <p role="status" className="mb-8 rounded-2xl border-2 border-selva bg-sol px-5 py-3 text-lg font-semibold">
          Listo, se guardó {guardado}.
        </p>
      )}
      {typeof borrado === "string" && (
        <p role="status" className="mb-8 rounded-2xl border-2 border-selva px-5 py-3 text-lg font-semibold">
          Se borró {borrado}.
        </p>
      )}

      <div className="flex flex-col gap-14">
        {/* ---------- Viajes ---------- */}
        <section aria-labelledby="t-viajes" className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Titulo nivel={1} id="t-viajes">
              Viajes
            </Titulo>
            <Boton href="/admin/viajes/nuevo">Cargar un viaje nuevo</Boton>
          </div>

          {listaViajes.length === 0 ? (
            <p className="text-lg">Todavía no hay viajes cargados.</p>
          ) : (
            <ul className="flex flex-col divide-y-2 divide-selva rounded-3xl border-2 border-selva">
              {listaViajes.map((v) => {
                const estado = !v.publicado ? "Sin publicar" : v.salida < hoy ? "Ya salió" : "Publicado";
                return (
                  <li key={v.id} className="flex flex-col gap-2 p-5 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold">{v.destino}</span>
                      <span>
                        Salida {fechaCorta(v.salida)} · {v.lugares} lugares ·{" "}
                        {precio(v.precio_monto === null ? null : Number(v.precio_monto), v.precio_moneda)}
                      </span>
                      <span className="font-semibold">{estado}</span>
                    </div>
                    <div className="flex gap-6">
                      <Link href={`/admin/viajes/${v.id}`} className={claseLink}>
                        Editar<span className="sr-only"> {v.destino}</span>
                      </Link>
                      {estado === "Publicado" && (
                        <Link href={`/viajes/${v.slug}`} target="_blank" className={claseLink}>
                          Ver en la web<span className="sr-only"> {v.destino}</span>
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* ---------- Pedidos de llamado ---------- */}
        <section aria-labelledby="t-pedidos" className="flex flex-col gap-5">
          <Titulo nivel={2} id="t-pedidos">
            Pedidos de llamado {pendientes > 0 && `(${pendientes} sin llamar)`}
          </Titulo>
          {listaPedidos.length === 0 ? (
            <p className="text-lg">Todavía no hay pedidos.</p>
          ) : (
            <ul className="flex flex-col divide-y-2 divide-selva rounded-3xl border-2 border-selva">
              {listaPedidos.map((p) => (
                <li key={p.id} className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col">
                    <span className="text-xl font-extrabold">{p.nombre}</span>
                    <a href={`tel:${p.telefono.replace(/[^\d+]/g, "")}`} className={claseLink}>
                      {p.telefono}
                    </a>
                    {p.email && <span>{p.email}</span>}
                    <span>
                      {p.viaje_destino} · pidió el {fechaHora(p.creado)}
                    </span>
                    <span className="font-semibold">{p.atendido ? "Ya lo llamamos" : "Sin llamar"}</span>
                  </div>
                  <form action={marcarAtendido}>
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="atendido" value={p.atendido ? "no" : "si"} />
                    <Boton type="submit" variante={p.atendido ? "secundario" : "primario"}>
                      {p.atendido ? "Marcar sin llamar" : "Ya lo llamé"}
                    </Boton>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ---------- Suscriptores ---------- */}
        <section aria-labelledby="t-mails" className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Titulo nivel={2} id="t-mails">
              Mails para promociones ({suscriptores.count ?? 0})
            </Titulo>
            {listaSuscriptores.length > 0 && (
              <a href="/admin/suscriptores.csv" className={claseLink}>
                Descargar la lista (para Excel)
              </a>
            )}
          </div>
          {listaSuscriptores.length === 0 ? (
            <p className="text-lg">Todavía no se sumó nadie.</p>
          ) : (
            <ul className="flex flex-col divide-y-2 divide-selva rounded-3xl border-2 border-selva">
              {listaSuscriptores.map((s) => (
                <li key={s.email} className="flex flex-col p-5">
                  <span className="font-semibold">{s.email}</span>
                  <span>
                    {s.nombre ? `${s.nombre} · ` : ""}
                    {s.origen === "pie" ? "Se sumó al club" : "Desde “Que me llamen”"} · {fechaHora(s.consentimiento)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
