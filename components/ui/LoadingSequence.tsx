"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps=["Menyusun kontur pulau...","Memuat topografi 3D...","Menghubungkan informasi wisata...","Menyiapkan pengalaman imersif..."];

export function LoadingSequence(){
  const [visible,setVisible]=useState(false); const [progress,setProgress]=useState(0);
  useEffect(()=>{
    const seen=localStorage.getItem("kangean-intro-seen"); if(seen) return;
    const reveal=window.setTimeout(()=>setVisible(true),0); const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches; const total=reduced?1000:4800;
    const start=performance.now(); const timer=window.setInterval(()=>{const p=Math.min(100,Math.round((performance.now()-start)/total*100));setProgress(p);if(p>=100){clearInterval(timer);localStorage.setItem("kangean-intro-seen","1");setTimeout(()=>setVisible(false),350)}},55);
    return()=>{clearTimeout(reveal);clearInterval(timer)};
  },[]);
  const skip=()=>{localStorage.setItem("kangean-intro-seen","1");setVisible(false)};
  return <AnimatePresence>{visible&&<motion.div className="intro" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <div className="intro-grid"/><div className="intro-orbit one"/><div className="intro-orbit two"/>
    <motion.div className="intro-brand" initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.8}}>
      <span className="brand-mark">〰</span><small>JURNAL</small><strong>KANGEAN</strong>
    </motion.div>
    <div className="intro-copy"><p>Memuat</p><h1>Kepulauan <em>Kangean</em></h1><span>{steps[Math.min(3,Math.floor(progress/25))]}</span></div>
    <div className="intro-progress"><b>{progress}%</b><i><span style={{width:`${progress}%`}}/></i></div>
    <button onClick={skip}>Lewati Intro</button>
  </motion.div>}</AnimatePresence>
}
