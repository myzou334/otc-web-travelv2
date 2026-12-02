import { Titulo } from "@/components/Titulo";
import { supabaseConfigurado } from "@/lib/supabase/config";
import { AvisoPanel } from "../Barra";
import { FormIngresar } from "./FormIngresar";

export default function Ingresar() {
  if (!supabaseConfigurado) {
    return (
      <AvisoPanel titulo="Falta configurar Supabase">
        <p>El panel funciona cuando la web está conectada a Supabase.</p>
        <p>Los pasos están en docs/SUPABASE.md.</p>
      </AvisoPanel>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 py-8">
      <span className="text-xl font-extrabold">OTC Travel Club · Panel</span>
      <Titulo nivel={1}>Entrar</Titulo>
      <FormIngresar />
    </main>
  );
}
