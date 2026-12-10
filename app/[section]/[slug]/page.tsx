import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeInfo, Clock, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { destinations } from "@/data/destinations";
import { culinary } from "@/data/culinary";
import { services } from "@/data/services";
import { culture } from "@/data/culture";
import { news } from "@/data/news";
import type { ContentItem } from "@/data/types";
import { ShareButton } from "@/components/ui/ShareButton";

const items: ContentItem[]=[...destinations,...culinary,...services,...culture];
const labels:Record<string,string>={wisata:"Wisata",kuliner:"Kuliner",layanan:"Layanan",budaya:"Budaya",berita:"Berita"};
export function generateStaticParams(){return [...items.map(i=>({section:i.category==="transportasi"?"layanan":i.category,slug:i.slug})),...news.map(n=>({section:"berita",slug:n.slug}))]}

export default async function DetailPage({params}:{params:Promise<{section:string,slug:string}>}){
  const {section,slug}=await params; const content=items.find(i=>i.slug===slug);const newsItem=news.find(n=>n.slug===slug);
  if(!content&&!newsItem)notFound();
  const title=content?.name??newsItem!.title;const description=content?.fullDescription??newsItem!.excerpt;const related=items.filter(i=>(i.category===content?.category)&&i.slug!==slug).slice(0,3);
  return <main className="detail-page"><header className="detail-nav"><Link href="/"><span>〰</span><b>JURNAL KANGEAN</b></Link><Link href="/"><ArrowLeft/> Kembali</Link></header>
    <section className="detail-hero"><div className="detail-landscape"><div/><i/><i/><span>{labels[section]??section}</span></div><div className="detail-title"><span>{labels[section]??section} · {content?.verified?"TERVERIFIKASI":"DATA DEMO"}</span><h1>{title}</h1><p>{content?.shortDescription??newsItem!.excerpt}</p><div><Link href={`/#lokasi=${slug}`}><MapPin/> Buka di peta 3D</Link><ShareButton title={title}/></div></div></section>
    <section className="detail-content"><article><span className="eyebrow">Catatan jurnal</span><h2>Tentang {title}</h2><p>{description}</p><p>Konten ini disiapkan sebagai fondasi editorial. Informasi faktual akan dilengkapi setelah melalui pemeriksaan sumber, tanggal pembaruan, dan—bila relevan—konfirmasi masyarakat setempat.</p><h3>Galeri</h3><div className="detail-gallery"><div/><div/><div/></div></article>
      <aside>{!content?.verified&&<div className="demo-note"><BadgeInfo/> Informasi belum diverifikasi</div>}<dl><dt><Clock/> Jam / waktu</dt><dd>{content?.openingHours||"Belum tersedia"}</dd><dt><ExternalLink/> Sumber</dt><dd>{content?.source||"Belum tersedia"}</dd><dt><ShieldCheck/> Pembaruan</dt><dd>{content?.lastUpdated||"Belum tersedia"}</dd></dl><Link href={`/#lokasi=${slug}`}><MapPin/> Lihat lokasi dalam 3D</Link></aside>
    </section>
    {related.length>0&&<section className="related"><span className="eyebrow">Jelajahi lagi</span><h2>Konten terkait</h2><div>{related.map(i=><Link href={`/${section}/${i.slug}`} key={i.id}><small>DATA DEMO</small><h3>{i.name}</h3><p>{i.shortDescription}</p></Link>)}</div></section>}
    <footer className="detail-footer"><strong>JURNAL KANGEAN</strong><p>Informasi perlu diverifikasi kembali sebelum digunakan sebagai acuan perjalanan atau layanan publik.</p></footer>
  </main>
}
