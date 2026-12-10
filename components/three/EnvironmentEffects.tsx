"use client";

import { Float, Stars } from "@react-three/drei";

export function EnvironmentEffects(){return <>
  <fog attach="fog" args={["#08253c",18,52]}/>
  <Stars radius={45} depth={12} count={450} factor={1.2} saturation={.1} fade speed={.2}/>
  <Float speed={.18} rotationIntensity={.05} floatIntensity={.45}>
    <group position={[8,6,-10]}>{Array.from({length:6},(_,i)=><mesh key={i} position={[i*.8,Math.sin(i)*.2,0]} scale={[1.7,.45,.75]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color="#d6e5e9" transparent opacity={.12}/></mesh>)}</group>
  </Float>
  <ambientLight intensity={.75}/><hemisphereLight args={["#97e8ef","#092231",1.1]}/>
  <mesh position={[15,8,-18]}><sphereGeometry args={[2.2,24,24]}/><meshBasicMaterial color="#fff0b3" toneMapped={false}/></mesh>
  <pointLight position={[12,7,-8]} intensity={45} distance={45} color="#ffd68a"/>
  <directionalLight position={[10,13,-6]} intensity={4.8} color="#ffe0a3" castShadow shadow-mapSize={[1024,1024]}/>
  <pointLight position={[3,3,3]} color="#30e4dc" intensity={8} distance={12}/>
  </>}
