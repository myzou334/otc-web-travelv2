import Link from "next/link";
import { Titulo } from "@/components/Titulo";

// Placeholder hasta la Etapa 2 (Inicio: header + grilla de viajes).
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-4 py-16">
      <Titulo nivel={1}>OTC Travel Club</Titulo>
      <p>[Inicio en construcción — Etapa 2]</p>
      <Link href="/estilo" className="font-semibold underline underline-offset-4">
        Ver la guía de estilo
      </Link>
    </main>
  );
}
