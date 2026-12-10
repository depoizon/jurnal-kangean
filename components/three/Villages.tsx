"use client";

function House({x,z,c="#e6d8be"}:{x:number,z:number,c?:string}) { return <group position={[x,.52,z]} scale={.16}>
  <mesh castShadow><boxGeometry args={[1.5,1,.9]}/><meshStandardMaterial color={c}/></mesh>
  <mesh position={[0,.7,0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[1.15,.7,4]}/><meshStandardMaterial color="#8f4635"/></mesh>
  </group>; }
export function Villages(){return <group>{Array.from({length:16},(_,i)=><House key={i} x={-2.4+(i%8)*.48} z={.6+Math.floor(i/8)*.42} c={i%3===0?"#d9be83":"#e5ded0"}/>)}</group>}
