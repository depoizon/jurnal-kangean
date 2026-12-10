"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { Ocean } from "./Ocean";
import { IslandTerrain, Vegetation } from "./IslandTerrain";
import { Boats } from "./Boats";
import { Villages } from "./Villages";
import { Hotspots } from "./Hotspots";
import { CameraController } from "./CameraController";
import { EnvironmentEffects } from "./EnvironmentEffects";
import { useKangeanStore } from "@/lib/store";

function IllustrationFallback(){return <div className="map-fallback" role="img" aria-label="Ilustrasi peta Kepulauan Kangean">
  <div className="fallback-island main"/><div className="fallback-island a"/><div className="fallback-island b"/>
  <p>Mode peta ilustratif</p><span>WebGL tidak tersedia, seluruh informasi tetap dapat dibaca di bawah.</span>
  </div>}

export default function KangeanScene(){
  const [webgl] = useState(() => {
    if (typeof window === "undefined") return true;
    try { const c=document.createElement("canvas"); return Boolean(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl"))); }
    catch { return false; }
  });
  const performanceMode=useKangeanStore(s=>s.performanceMode);
  if(!webgl) return <IllustrationFallback/>;
  return <Canvas shadows={!performanceMode} dpr={performanceMode?[.7,1]:[1,1.5]} camera={{position:[12,8.2,15],fov:38,near:.1,far:100}} gl={{antialias:!performanceMode,alpha:false,powerPreference:"high-performance"}} fallback={<IllustrationFallback/>}>
    <color attach="background" args={["#061b2d"]}/>
    <Suspense fallback={null}>
      <EnvironmentEffects/><Ocean/><group position={[3,0,0]}><IslandTerrain/><Vegetation/><Villages/><Boats/><Hotspots/></group><CameraController/>
    </Suspense>
  </Canvas>;
}
