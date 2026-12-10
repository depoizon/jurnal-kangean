"use client";

import { Html } from "@react-three/drei";
import { islandLocations } from "@/data/islandLocations";
import { useKangeanStore } from "@/lib/store";

const colors: Record<string,string> = { wisata:"#42f5d4", kuliner:"#ffb14a", layanan:"#60a5fa", budaya:"#db7cff", transportasi:"#f97364", berita:"#f9e36b" };

export function Hotspots(){
  const select=useKangeanStore(s=>s.select);
  return <group>{islandLocations.slice(0,9).map(item=><group key={item.id} position={item.coordinates3D}>
    <mesh position={[0,.18,0]}><sphereGeometry args={[.07,12,12]}/><meshBasicMaterial color={colors[item.category]}/></mesh>
    <mesh position={[0,-.08,0]}><cylinderGeometry args={[.015,.04,.45,8]}/><meshBasicMaterial color={colors[item.category]} transparent opacity={.7}/></mesh>
    <Html center distanceFactor={11} zIndexRange={[20,0]}>
      <button className="hotspot-label" style={{"--spot":colors[item.category]} as React.CSSProperties} onClick={()=>select(item)} aria-label={`Buka informasi ${item.name}`}>
        <span />{item.name}
      </button>
    </Html>
  </group>)}</group>
}
