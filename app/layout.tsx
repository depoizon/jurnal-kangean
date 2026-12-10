import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const socialImage = `${protocol}://${host}/og.png`;
  return {
    title: { default:"Jurnal Kangean — Jelajahi Kepulauan Kangean", template:"%s | Jurnal Kangean" },
    description:"Menjelajahi alam, budaya, wisata, kuliner, dan kehidupan Kepulauan Kangean melalui jurnal dan peta 3D interaktif.",
    openGraph:{title:"Jurnal Kangean",description:"Jelajahi Kepulauan Kangean dalam dunia 3D.",type:"website",locale:"id_ID",images:[socialImage]},
    twitter:{card:"summary_large_image",title:"Jurnal Kangean",description:"Jelajahi Kepulauan Kangean dalam dunia 3D.",images:[socialImage]}
  };
}

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}
