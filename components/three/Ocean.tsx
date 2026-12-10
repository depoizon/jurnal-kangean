"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function Ocean() {
  const mesh = useRef<THREE.Mesh<THREE.PlaneGeometry>>(null);
  useFrame(({clock}) => {
    if(!mesh.current) return;
    const p = mesh.current.geometry.attributes.position as THREE.BufferAttribute;
    const t = clock.elapsedTime;
    for(let i=0;i<p.count;i++) {
      const x=p.getX(i), y=p.getY(i);
      p.setZ(i, Math.sin(x*.42+t*.42)*.045 + Math.cos(y*.55+t*.3)*.035);
    }
    p.needsUpdate=true;
  });
  return <>
    <mesh ref={mesh} rotation={[-Math.PI/2,0,0]} position={[0,-.05,0]} receiveShadow>
      <planeGeometry args={[70,55,42,34]} />
      <meshPhysicalMaterial color="#087b91" roughness={.18} metalness={.08} transmission={.08} transparent opacity={.96} />
    </mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]}>
      <circleGeometry args={[13,64]} />
      <meshBasicMaterial color="#13b9b4" transparent opacity={.18} />
    </mesh>
  </>;
}
