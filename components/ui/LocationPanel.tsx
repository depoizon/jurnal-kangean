"use client";

import Link from "next/link";
import { ArrowLeft, BadgeInfo, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useKangeanStore } from "@/lib/store";

export function LocationPanel(){const selected=useKangeanStore(s=>s.selected);const select=useKangeanStore(s=>s.select);return <AnimatePresence>{selected&&<motion.aside className="location-panel" initial={{opacity:0,x:36}} animate={{opacity:1,x:0}} exit={{opacity:0,x:36}}>
  <button className="close" onClick={()=>select(null)} aria-label="Tutup panel"><X/></button><span className="eyebrow">{selected.category}</span><h2>{selected.name}</h2><p>{selected.shortDescription}</p>
  {!selected.verified&&<div className="demo-note"><BadgeInfo/> Data Demo — perlu verifikasi</div>}
  <div className="mini-gallery"><span/><span/><span/></div>
  <Link href={`/${selected.category === "transportasi" ? "layanan" : selected.category}/${selected.slug}`}>Baca selengkapnya <ExternalLink/></Link>
  <button className="back" onClick={()=>select(null)}><ArrowLeft/> Kembali ke peta</button>
  </motion.aside>}</AnimatePresence>}
