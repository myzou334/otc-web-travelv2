import { Boton } from "@/components/Boton";
import { Encabezado } from "@/components/Encabezado";
import { Titulo } from "@/components/Titulo";

export default function NoEncontrado() {
  return (
    <>
      <Encabezado />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center gap-5 px-4 py-16">
        <Titulo nivel={1}>No encontramos esta página</Titulo>
        <p>Puede que el viaje ya no esté publicado.</p>
        <Boton href="/">Ver todos los viajes</Boton>
      </main>
    </>
  );
}
