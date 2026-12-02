import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel · OTC Travel Club",
  robots: { index: false, follow: false },
};

/** Panel de administración: sin el encabezado ni el pie públicos. */
export default function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  return <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 md:px-8">{children}</div>;
}
