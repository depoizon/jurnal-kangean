"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

function Boat({ position, speed=.12 }: {position:[number,number,number], speed?:number}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{ if(ref.current){ ref.current.position.x=position[0]+Math.sin(clock.elapsedTime*speed)*1.1; ref.current.rotation.z=Math.sin(clock.elapsedTime*.7)*.025; }});
  return <group ref={ref} position={position} scale={.22}>
    <mesh><boxGeometry args={[1.8,.28,.55]} /><meshStandardMaterial color="#f3efe0" /></mesh>
    <mesh position={[0,.45,0]}><boxGeometry args={[.65,.55,.45]} /><meshStandardMaterial color="#db5845" /></mesh>
    <mesh position={[0,.9,0]}><cylinderGeometry args={[.035,.035,1.1,6]} /><meshStandardMaterial color="#e7d7a7" /></mesh>
  </group>;
}

export function Boats(){ return <group><Boat position={[-6,.15,3.4]} /><Boat position={[2,.12,-3.3]} speed={.18}/><Boat position={[7,.12,3.6]} speed={.09}/></group> }
