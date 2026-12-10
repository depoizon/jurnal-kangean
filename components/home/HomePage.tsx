"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, BadgeInfo, BookOpen, Building2, CalendarDays, Compass, HeartPulse, MapPin, Play, Ship, Sparkles, Store, UtensilsCrossed } from "lucide-react";
import { destinations } from "@/data/destinations";
import { culinary } from "@/data/culinary";
import { services } from "@/data/services";
import { culture } from "@/data/culture";
import { news } from "@/data/news";
import { useKangeanStore } from "@/lib/store";
import { LoadingSequence } from "@/components/ui/LoadingSequence";
import { Navigation } from "@/components/ui/Navigation";
import { SceneControls } from "@/components/ui/SceneControls";
import { LocationPanel } from "@/components/ui/LocationPanel";

const KangeanScene=dynamic(()=>import("@/components/three/KangeanScene"),{ssr:false,loading:()=> <div className="scene-loading"><span/>Menyusun pulau 3D...</div>});
function Visual({type}:{type:string}){return <div className={`card-visual ${type.replaceAll(" ","-")}`}><div className="visual-sun"/><i/><i/><i/><span>{type}</span></div>}

export default function HomePage(){
  const root=useRef<HTMLDivElement>(null);const select=useKangeanStore(s=>s.select);const setMode=useKangeanStore(s=>s.setMode);
  useLayoutEffect(()=>{gsap.registerPlugin(ScrollTrigger);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const ctx=gsap.context(()=>{
    gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>gsap.from(el,{opacity:0,y:50,duration:.85,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 84%"}}));
    ScrollTrigger.create({trigger:"#wisata",start:"top 65%",onEnter:()=>setMode("explore"),onLeaveBack:()=>setMode("map")});
  },root);return()=>ctx.revert()},[setMode]);
  useEffect(()=>{const hash=location.hash;if(hash.startsWith("#lokasi=")){const slug=hash.replace("#lokasi=","");const item=[...destinations,...culinary,...services,...culture].find(x=>x.slug===slug);if(item)select(item)}},[select]);
  return <div ref={root} className="site-shell"><LoadingSequence/><Navigation/><main>
    <section id="beranda" className="hero"><div className="scene-wrap" id="jelajah"><KangeanScene/></div><div className="hero-vignette"/><div className="hero-contours" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="hero-copy"><span className="hero-journal">J U R N A L</span><h1>KANGEAN</h1><div className="hero-rule"><i/></div><h2>Jelajahi <em>Kepulauan Kangean</em> dalam Dunia <em>3D</em></h2><p>Menjelajahi alam, budaya, dan kehidupan Kepulauan Kangean melalui dunia digital interaktif.</p>
        <div className="hero-actions"><button onClick={()=>setMode("explore")}><Play/> Mulai Jelajah 3D</button><button onClick={()=>setMode("map")} className="ghost"><Compass/> Lihat Peta</button><a href="#akses" className="text-link"><Ship/> Cara ke Kangean</a></div>
        <div className="hero-meta"><span><Sparkles/> Dunia pulau prosedural</span><span><MapPin/> Kecamatan Arjasa, Kab. Sumenep</span></div>
      </div><SceneControls/><LocationPanel/><div className="scroll-cue"><span/>Gulir untuk membaca jurnal</div>
    </section>

    <section id="wisata" className="content-section island-section"><div className="section-head reveal"><div><span className="eyebrow">Jelajah bahari</span><h2>Wisata <em>Pilihan</em></h2></div><p>Mulai dari pesisir, gua, hingga taman laut. Entri awal ini adalah struktur data demo yang siap diperkaya bersama sumber lokal.</p></div>
      <div className="card-grid destinations">{destinations.map((item,i)=><article className="content-card reveal" key={item.id}><Visual type={["pesisir","gua","pulau","terumbu"][i]}/><div className="card-body"><span>{item.verified?"Terverifikasi":"Data Demo"}</span><h3>{item.name}</h3><p>{item.shortDescription}</p><div><Link href={`/wisata/${item.slug}`}>Lihat detail <ArrowRight/></Link><button onClick={()=>{select(item);scrollTo({top:0,behavior:"smooth"})}}><MapPin/> Peta 3D</button></div></div></article>)}</div>
    </section>

    <section id="kuliner" className="content-section split-section"><div className="culinary-feature reveal"><Visual type="cita rasa laut"/><div><span className="eyebrow">Dari dapur pulau</span><h2>Kuliner <em>Kangean</em></h2><p>Merawat cerita makanan melalui resep, ingatan keluarga, dan hasil laut. Semua detail faktual akan ditambahkan setelah verifikasi.</p><Link href={`/kuliner/${culinary[0].slug}`}>Buka jurnal kuliner <ArrowRight/></Link></div></div>
      <div className="mini-list">{culinary.map(item=><Link className="reveal" key={item.id} href={`/kuliner/${item.slug}`}><span><UtensilsCrossed/></span><div><small>DATA DEMO</small><h3>{item.name}</h3><p>{item.shortDescription}</p></div><ArrowRight/></Link>)}</div>
    </section>

    <section id="layanan" className="content-section service-section"><div className="section-head reveal"><div><span className="eyebrow">Direktori warga</span><h2>Layanan <em>Masyarakat</em></h2></div><div className="verify-banner"><BadgeInfo/> Kontak, jam, jadwal, dan tarif sengaja dikosongkan sebelum diverifikasi.</div></div>
      <div className="service-grid">{services.map((item,i)=><Link className="service-card reveal" href={`/layanan/${item.slug}`} key={item.id}><span>{i===0?<Ship/>:i===1?<HeartPulse/>:<Building2/>}</span><small>{item.category}</small><h3>{item.name}</h3><p>{item.shortDescription}</p><dl><dt>Jam</dt><dd>Belum diverifikasi</dd><dt>Kontak</dt><dd>Belum tersedia</dd></dl><b>Buka direktori <ArrowRight/></b></Link>)}</div>
    </section>

    <section id="pusat-arjasa" className="arjasa-section"><div className="arjasa-map reveal"><div className="map-rings"/><span className="map-pin"><MapPin/></span><small>RUANG PUBLIK</small><b>Pusat Arjasa</b></div><div className="arjasa-copy reveal"><span className="eyebrow">Nadi aktivitas pulau</span><h2>Pusat <em>Arjasa</em></h2><p>Ruang editorial untuk pasar, pelabuhan, pusat layanan, agenda lokal, dan aktivitas masyarakat—tanpa mengklaim lokasi resmi yang belum terverifikasi.</p><div className="stat-row"><span><Store/><b>Pasar</b><small>Data akan datang</small></span><span><Ship/><b>Pelabuhan</b><small>Perlu verifikasi</small></span><span><CalendarDays/><b>Agenda</b><small>Belum tersedia</small></span></div></div></section>

    <section id="berita" className="content-section news-section"><div className="section-head reveal"><div><span className="eyebrow">Kabar dari kepulauan</span><h2>Berita <em>Kangean</em></h2></div><p>Hanya berita dengan sumber, tanggal, dan proses editorial yang akan dipublikasikan.</p></div><div className="news-grid">{news.map((n,i)=><article className={`news-card reveal ${i===0?"lead":""}`} key={n.slug}><Visual type={n.category}/><div><span>CONTOH KONTEN · {n.category}</span><h3>{n.title}</h3><p>{n.excerpt}</p><Link href={`/berita/${n.slug}`}>Lihat ruang berita <ArrowRight/></Link></div></article>)}</div></section>

    <section id="budaya" className="editorial-section"><div className="editorial-title reveal"><span>JURNAL 01 — CERITA KANGEAN</span><h2>Suara dari<br/><em>pulau-pulau</em></h2></div><div className="editorial-grid">{culture.map((item,i)=><Link className="story-card reveal" href={`/budaya/${item.slug}`} key={item.id}><Visual type={i===0?"laut & keluarga":"ingatan tempat"}/><small>KERANGKA EDITORIAL</small><h3>{item.name}</h3><p>{item.shortDescription}</p><span>Baca cerita <ArrowRight/></span></Link>)}<blockquote className="reveal"><BookOpen/><p>“Sebuah jurnal digital yang tumbuh dari sumber, suara, dan izin masyarakatnya.”</p><small>Prinsip editorial Jurnal Kangean</small></blockquote></div></section>

    <section id="galeri" className="gallery-section reveal"><div><span className="eyebrow">Arsip visual</span><h2>Galeri <em>Kangean</em></h2><p>Ruang untuk dokumentasi berizin dari warga, peneliti, dan pelancong.</p></div><div className="gallery-mosaic"><Visual type="pesisir"/><Visual type="desa"/><Visual type="laut"/><Visual type="senja"/></div></section>
    <section id="tentang" className="about-section"><div className="reveal"><span className="logo-big">〰</span><h2>JURNAL<br/>KANGEAN</h2></div><div className="reveal"><p>Menjelajahi Alam, Budaya, dan Kehidupan Kepulauan Kangean.</p><p>Proyek ini menggabungkan jurnal lokal, direktori informasi, dan peta WebGL untuk membuka ruang dokumentasi yang bertanggung jawab.</p></div></section>
  </main>
  <footer><div className="footer-brand"><span>〰</span><strong>JURNAL KANGEAN</strong><p>Menjelajahi Alam, Budaya, dan Kehidupan Kepulauan Kangean.</p></div><div><b>Navigasi</b><a href="#wisata">Wisata</a><a href="#kuliner">Kuliner</a><a href="#layanan">Layanan</a><a href="#budaya">Budaya</a></div><div id="akses"><b>Informasi</b><a href="#berita">Sumber informasi</a><a href="#tentang">Tentang proyek</a><a href="#tentang">Kebijakan privasi</a></div><p className="disclaimer">Informasi pada website ini perlu diverifikasi kembali sebelum digunakan sebagai acuan perjalanan, layanan publik, jadwal transportasi, atau kondisi lapangan.</p></footer>
  </div>;
}
