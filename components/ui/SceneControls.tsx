"use client";

import { Compass, Expand, LocateFixed, Map, Minus, Plus, RotateCcw, Route, Volume2, VolumeX, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useKangeanStore } from "@/lib/store";

export function SceneControls(){
  const {mode,setMode,commandCamera,performanceMode,setPerformanceMode,soundOn,setSoundOn}=useKangeanStore();
  const [volume,setVolume]=useState(.18); const audio=useRef<{ctx:AudioContext,gain:GainNode,source:AudioBufferSourceNode}|null>(null);
  useEffect(()=>{if(soundOn&&!audio.current){const ctx=new AudioContext();const length=ctx.sampleRate*2;const buffer=ctx.createBuffer(1,length,ctx.sampleRate);const d=buffer.getChannelData(0);for(let i=0;i<length;i++)d[i]=(Math.random()*2-1)*(.3+Math.sin(i/ctx.sampleRate*Math.PI)*.12);const source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;const filter=ctx.createBiquadFilter();filter.type="lowpass";filter.frequency.value=480;const gain=ctx.createGain();gain.gain.value=.18;source.connect(filter).connect(gain).connect(ctx.destination);source.start();audio.current={ctx,gain,source};}if(!soundOn&&audio.current){audio.current.source.stop();audio.current.ctx.close();audio.current=null}},[soundOn]);
  useEffect(()=>{if(audio.current)audio.current.gain.gain.value=volume},[volume]);
  const zoom=(delta:number)=>{const c=document.querySelector("canvas");c?.dispatchEvent(new WheelEvent("wheel",{deltaY:delta,bubbles:true}))};
  const fullscreen=()=>document.documentElement.requestFullscreen?.();
  return <>
    <div className="mode-switch"><button className={mode==="map"?"active":""} onClick={()=>setMode("map")}><Map/> Mode Peta</button><button className={mode==="explore"?"active":""} onClick={()=>setMode("explore")}><Route/> Jelajah</button></div>
    <div className="scene-tools" aria-label="Kontrol peta 3D">
      <div className="mini-compass"><Compass/><b>U</b></div>
      <button onClick={()=>commandCamera("reset")} aria-label="Reset kamera"><RotateCcw/></button><button onClick={()=>commandCamera("top")} aria-label="Tampilan atas"><LocateFixed/></button>
      <button onClick={()=>zoom(-180)} aria-label="Perbesar"><Plus/></button><button onClick={()=>zoom(180)} aria-label="Perkecil"><Minus/></button><button onClick={fullscreen} aria-label="Layar penuh"><Expand/></button>
      <button className={performanceMode?"active":""} onClick={()=>setPerformanceMode(!performanceMode)} aria-label="Mode hemat performa"><Zap/></button>
    </div>
    <div className="audio-control"><button onClick={()=>setSoundOn(!soundOn)} aria-label={soundOn?"Matikan suara lingkungan":"Aktifkan suara lingkungan"}>{soundOn?<Volume2/>:<VolumeX/>}<span>{soundOn?"Suasana aktif":"Suara mati"}</span></button>{soundOn&&<input aria-label="Volume suara lingkungan" type="range" min="0" max="0.4" step="0.02" value={volume} onChange={e=>setVolume(+e.target.value)}/>}</div>
  </>
}
