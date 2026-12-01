import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Encabezado } from "@/components/Encabezado";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OTC Travel Club",
  description: "Viajes, escapadas y experiencias. Atención por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-crema text-selva">
        <Encabezado />
        {children}
      </body>
    </html>
  );
}
