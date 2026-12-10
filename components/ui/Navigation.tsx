"use client";

import { useEffect, useState } from "react";
import { Compass, Home, Images, Landmark, Map, Menu, Newspaper, Search, ShipWheel, Utensils, X } from "lucide-react";

const links=[
  ["Beranda","#beranda"],["Jelajah 3D","#jelajah"],["Wisata","#wisata"],["Kuliner","#kuliner"],["Layanan","#layanan"],["Budaya","#budaya"],["Berita","#berita"],["Galeri","#galeri"],["Tentang Kangean","#tentang"]
];
export function Navigation(){
  const [solid,setSolid]=useState(false);const [open,setOpen]=useState(false);
  useEffect(()=>{const fn=()=>setSolid(scrollY>40);addEventListener("scroll",fn);return()=>removeEventListener("scroll",fn)},[]);
  return <>
    <header className={`nav ${solid?"solid":""}`}><a className="logo" href="#beranda" aria-label="Jurnal Kangean, beranda"><span>〰</span><div><small>JURNAL</small><strong>KANGEAN</strong></div></a>
      <nav>{links.slice(0,7).map(([n,h])=><a key={n} href={h}>{n}</a>)}</nav>
      <div className="nav-actions"><button aria-label="Cari"><Search size={18}/></button><span>ID</span><a className="enter" href="#jelajah">Jelajahi</a><button className="menu" onClick={()=>setOpen(!open)} aria-label="Buka menu">{open?<X/>:<Menu/>}</button></div>
    </header>
    {open&&<div className="mobile-menu">{links.map(([n,h])=><a key={n} href={h} onClick={()=>setOpen(false)}>{n}</a>)}</div>}
    <aside className="side-nav" aria-label="Navigasi cepat"><a href="#beranda"><Home/><span>Beranda</span></a><a href="#jelajah"><Map/><span>Peta</span></a><a href="#wisata"><Compass/><span>Wisata</span></a><a href="#budaya"><Landmark/><span>Budaya</span></a><a href="#galeri"><Images/><span>Galeri</span></a></aside>
    <nav className="bottom-nav" aria-label="Navigasi seluler"><a href="#beranda"><Home/><span>Beranda</span></a><a href="#jelajah"><ShipWheel/><span>Jelajah</span></a><a href="#wisata"><Compass/><span>Wisata</span></a><a href="#kuliner"><Utensils/><span>Kuliner</span></a><a href="#berita"><Newspaper/><span>Berita</span></a></nav>
  </>;
}
