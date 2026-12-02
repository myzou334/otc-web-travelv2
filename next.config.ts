import type { NextConfig } from "next";

// Fotos de los viajes: se suben desde /admin al almacenamiento público de Supabase.
// Si la URL de .env.local está mal (ej.: pegaron la clave en su lugar), se avisa y la web sigue andando.
function patronFotosSupabase(): URL[] {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  try {
    const base = new URL(url.trim()); // .origin descarta "/rest/v1/" si lo pegaron
    if (base.protocol !== "https:" || url.includes("xxxx")) throw new Error("no válida");
    return [new URL(`${base.origin}/storage/v1/object/public/fotos/**`)];
  } catch {
    console.warn(
      "⚠ NEXT_PUBLIC_SUPABASE_URL en .env.local no es una URL válida (tiene que ser https://xxxx.supabase.co).",
    );
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: patronFotosSupabase(),
  },
  experimental: {
    serverActions: {
      // Las fotos de los viajes se suben desde /admin (hasta 5 MB). El límite por defecto es 1 MB.
      bodySizeLimit: "6mb",
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
