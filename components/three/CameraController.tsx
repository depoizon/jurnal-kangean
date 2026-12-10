"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useKangeanStore } from "@/lib/store";

export function CameraController(){
  const controls=useRef<OrbitControlsImpl>(null);
  const {camera}=useThree();
  const command=useKangeanStore(s=>s.cameraCommand);
  const selected=useKangeanStore(s=>s.selected);
  const mode=useKangeanStore(s=>s.mode);
  useEffect(()=>{
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration=reduced?.3:1.35;
    let target={x:0,y:0,z:0}, pos={x:12,y:8.2,z:15};
    if(command==="top"){pos={x:0,y:17,z:.1}; target={x:.5,y:0,z:.3};}
    if(command==="focus"&&selected){const [x,y,z]=selected.coordinates3D; pos={x:x+5.8,y:y+3.1,z:z+3.2}; target={x:x+3,y,z};}
    gsap.to(camera.position,{...pos,duration,ease:"power2.inOut",onUpdate:()=>controls.current?.update()});
    if(controls.current) gsap.to(controls.current.target,{...target,duration,ease:"power2.inOut"});
  },[command,selected,camera]);
  return <OrbitControls ref={controls} makeDefault enablePan={mode==="explore"} minDistance={4} maxDistance={24} minPolarAngle={.22} maxPolarAngle={Math.PI/2.08} target={[0,0,0]} enableDamping dampingFactor={.055}/>;
}
