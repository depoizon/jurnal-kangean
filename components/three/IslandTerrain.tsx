"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useKangeanStore } from "@/lib/store";

type Point = [number, number];
type IslandSpec = { points: Point[]; position: [number, number, number]; scale: number };

// Traced and normalized from the supplied Arjasa/Kangean map references.
// The deep southern inlets are intentionally retained to match the real silhouette.
const mainOutline: Point[] = [
  [-7.15,.38],[-7.02,-.18],[-6.72,-.48],[-6.32,-.42],[-6.15,-.78],[-5.76,-.72],[-5.56,-1.18],[-5.15,-1.58],[-4.74,-1.52],[-4.58,-1.05],[-4.28,-.92],[-4.12,-1.48],[-3.78,-1.78],[-3.36,-1.58],[-3.18,-1.02],[-2.82,-.82],[-2.55,-1.18],[-2.18,-1.55],[-1.76,-1.5],[-1.48,-1.1],[-1.22,-.76],[-.88,-.98],[-.72,-1.48],[-.32,-1.64],[.06,-1.38],[.18,-.84],[.52,-.66],[.76,-1.15],[1.14,-1.34],[1.43,-1.04],[1.58,-.56],[1.96,-.44],[2.28,-.78],[2.65,-.84],[2.9,-.48],[3.22,-.34],[3.58,-.62],[3.92,-.62],[4.18,-.26],[4.62,-.18],[5.02,.02],[5.48,.18],[5.92,.5],[6.38,.82],[6.58,1.18],[6.38,1.5],[5.86,1.65],[5.2,1.72],[4.55,1.76],[3.86,1.83],[3.2,1.9],[2.5,1.96],[1.76,2.05],[1.02,2.12],[.3,2.08],[-.42,2.13],[-1.12,2.08],[-1.78,2.12],[-2.44,2.05],[-3.12,2.1],[-3.82,2.04],[-4.46,1.97],[-5.08,1.86],[-5.66,1.72],[-6.18,1.54],[-6.6,1.3],[-6.92,.94]
];

const saobiOutline: Point[] = [[-1.1,.2],[-.9,-.38],[-.45,-.65],[.2,-.66],[.86,-.48],[1.25,-.08],[1.05,.32],[.42,.48],[-.2,.52],[-.78,.42]];
const paliatOutline: Point[] = [[-1.45,.42],[-1.3,-.28],[-.78,-.55],[-.12,-.62],[.58,-.45],[1.25,-.2],[1.55,.2],[1.2,.58],[.45,.68],[-.4,.65],[-1.05,.58]];
const sepanjangOutline: Point[] = [[-1.35,.9],[-1.5,.25],[-1.34,-.55],[-.82,-1.22],[-.1,-1.5],[.72,-1.38],[1.28,-.82],[1.5,-.05],[1.36,.72],[.82,1.35],[.05,1.58],[-.7,1.4]];
const mamburitOutline: Point[] = [[-1.25,.28],[-.95,-.52],[-.2,-.72],[.7,-.5],[1.18,-.05],[.9,.45],[.15,.65],[-.65,.58]];
const isletOutline: Point[] = [[-.72,.05],[-.48,-.42],[.08,-.55],[.62,-.2],[.58,.3],[.1,.55],[-.46,.42]];

const islandSpecs: IslandSpec[] = [
  { points: mainOutline, position:[0,0,0], scale:1 },
  { points: saobiOutline, position:[1.35,-.05,3.35], scale:.72 },
  { points: paliatOutline, position:[4.55,-.04,2.35], scale:.8 },
  { points: sepanjangOutline, position:[7.2,-.1,5.05], scale:1.03 },
  { points: mamburitOutline, position:[-8.05,-.08,2.55], scale:.72 },
  { points: isletOutline, position:[6.4,-.08,1.15], scale:.55 },
  { points: isletOutline, position:[7.45,-.09,.78], scale:.4 },
  { points: isletOutline, position:[8.45,-.09,.4], scale:.34 },
  { points: isletOutline, position:[9.4,-.1,.15], scale:.3 },
  { points: isletOutline, position:[-7.05,-.08,-.1], scale:.23 },
];

function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function textureFromPalette(palette: [number,number,number][], seed: number, repeat: [number,number]) {
  const size=192, data=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const broad=(Math.sin((x+seed)*.075)+Math.cos((y-seed)*.067)+2)/4;
    const fine=seeded(x*3.17+y*11.31+seed);
    const grain=seeded(x*19.7-y*7.9+seed*2.4);
    const n=Math.min(.999,Math.max(0,broad*.52+fine*.34+grain*.14));
    const band=Math.min(palette.length-1,Math.floor(n*palette.length));
    const c=palette[band], j=(grain-.5)*18, i=(y*size+x)*4;
    data[i]=Math.max(0,Math.min(255,c[0]+j));data[i+1]=Math.max(0,Math.min(255,c[1]+j));data[i+2]=Math.max(0,Math.min(255,c[2]+j));data[i+3]=255;
  }
  const texture=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
  texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(...repeat);texture.anisotropy=4;texture.needsUpdate=true;
  return texture;
}

function useTerrainTextures(){
  const textures=useMemo(()=>({
    forest:textureFromPalette([[29,83,51],[39,105,58],[52,119,63],[73,119,62],[92,106,60]],13,[4,3]),
    sand:textureFromPalette([[194,171,111],[218,197,137],[231,214,161],[181,155,98]],31,[5,3]),
    rock:textureFromPalette([[81,82,67],[105,93,70],[69,78,63],[128,110,80]],57,[4,3]),
  }),[]);
  useEffect(()=>()=>Object.values(textures).forEach(t=>t.dispose()),[textures]);
  return textures;
}

function makeShape(points: Point[], scale=1){const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x*scale,y*scale):shape.moveTo(x*scale,y*scale));shape.closePath();return shape;}

function Island({spec,textures}:{spec:IslandSpec;textures:ReturnType<typeof useTerrainTextures>}){
  const shape=useMemo(()=>makeShape(spec.points,spec.scale),[spec]);
  const beach=useMemo(()=>makeShape(spec.points,spec.scale*1.075),[spec]);
  return <group position={spec.position} rotation={[-Math.PI/2,0,0]}>
    <mesh position={[0,0,-.03]} receiveShadow>
      <extrudeGeometry args={[beach,{depth:.19,bevelEnabled:true,bevelSize:.13,bevelThickness:.065,curveSegments:3}]}/>
      <meshStandardMaterial map={textures.sand} bumpMap={textures.sand} bumpScale={.055} color="#e1cf91" roughness={.98}/>
    </mesh>
    <mesh position={[0,0,.1]} castShadow receiveShadow>
      <extrudeGeometry args={[shape,{depth:.42,bevelEnabled:true,bevelSize:.17,bevelThickness:.13,curveSegments:3}]}/>
      <meshStandardMaterial attach="material-0" map={textures.forest} bumpMap={textures.forest} bumpScale={.08} color="#79a25d" roughness={.96}/>
      <meshStandardMaterial attach="material-1" map={textures.rock} bumpMap={textures.rock} bumpScale={.1} color="#786d4c" roughness={1}/>
    </mesh>
  </group>;
}

const hills: [number,number,number,number,number,number][] = [
  [-5.65,.72,.25,1.15,.48,.68],[-4.7,.88,.15,1.38,.58,.76],[-3.65,1.04,.38,1.55,.72,.82],[-2.45,.82,.5,1.25,.55,.72],[-1.35,.94,.42,1.5,.62,.8],[-.15,.72,.5,1.28,.5,.68],[1.1,.82,.56,1.4,.6,.76],[2.35,.72,.5,1.22,.48,.66],[3.55,.66,.62,1.18,.45,.64],[4.75,.58,.72,1,.4,.58],
  [7.25,.68,5.05,1.1,.58,.9],[7.4,.58,5.65,.82,.45,.68],[4.55,.48,2.35,.8,.36,.5]
];

export function IslandTerrain(){
  const textures=useTerrainTextures();
  return <group position={[0,.12,0]}>
    {islandSpecs.map((spec,i)=><Island key={i} spec={spec} textures={textures}/>)}
    <group>{hills.map(([x,y,z,sx,sy,sz],i)=><mesh key={i} position={[x,y,z]} scale={[sx,sy,sz]} castShadow receiveShadow>
      <icosahedronGeometry args={[1,4]}/><meshStandardMaterial map={textures.forest} bumpMap={textures.rock} bumpScale={.08} color={i%3===0?"#5f8a50":"#4e7d49"} roughness={.98}/>
    </mesh>)}</group>
  </group>;
}

function pointInPolygon(x:number,y:number,points:Point[]){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [xi,yi]=points[i],[xj,yj]=points[j];const intersect=((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi);if(intersect)inside=!inside;}return inside;}

export function Vegetation(){
  const trunks=useRef<THREE.InstancedMesh>(null), crowns=useRef<THREE.InstancedMesh>(null), shrubs=useRef<THREE.InstancedMesh>(null);
  const count=useKangeanStore(s=>s.performanceMode)?130:380;
  const points=useMemo(()=>{
    const result:{x:number;y:number;z:number;s:number;c:THREE.Color}[]=[];let attempt=0;
    while(result.length<count&&attempt<count*12){
      const rx=seeded(attempt*2.31+9),rz=seeded(attempt*5.17+21);const x=-6.7+rx*12.6,z=-1.25+rz*3.0;attempt++;
      if(!pointInPolygon(x,z,mainOutline)||Math.abs(z)<.12&&x>-3&&x<-.4)continue;
      const ridge=.48+.38*Math.max(0,Math.sin((x+5.8)*.78))*(1-Math.min(1,Math.abs(z)/1.8));
      result.push({x,y:ridge,z,s:.72+seeded(attempt*7.7)*.7,c:new THREE.Color(seeded(attempt)> .64?"#2f6f3f":seeded(attempt*3)>.45?"#1d5637":"#43834a")});
    }
    // Forest cover on Paliat and Sepanjang.
    for(let i=0;i<Math.floor(count*.25);i++){const island=i%2===0?{x:4.55,z:2.35,rx:1.15,rz:.45}:{x:7.2,z:5.05,rx:1.05,rz:1.18};const a=seeded(i*9.1)*Math.PI*2,r=Math.sqrt(seeded(i*4.7));result.push({x:island.x+Math.cos(a)*island.rx*r,y:.48+seeded(i)*.25,z:island.z+Math.sin(a)*island.rz*r,s:.65+seeded(i*3)*.55,c:new THREE.Color(i%3?"#235e39":"#4a8246")});}
    return result;
  },[count]);
  useLayoutEffect(()=>{
    const d=new THREE.Object3D();points.forEach((p,i)=>{
      d.position.set(p.x,p.y-.08,p.z);d.scale.set(.035*p.s,.28*p.s,.035*p.s);d.rotation.set(0,seeded(i)*Math.PI,0);d.updateMatrix();trunks.current?.setMatrixAt(i,d.matrix);
      d.position.set(p.x,p.y+.16*p.s,p.z);d.scale.set(.13*p.s,.2*p.s,.13*p.s);d.rotation.set(seeded(i)*.15,seeded(i*2)*Math.PI,0);d.updateMatrix();crowns.current?.setMatrixAt(i,d.matrix);crowns.current?.setColorAt(i,p.c);
      d.position.set(p.x+.08,p.y-.01,p.z-.05);d.scale.set(.08*p.s,.07*p.s,.08*p.s);d.updateMatrix();shrubs.current?.setMatrixAt(i,d.matrix);
    });
    [trunks.current,crowns.current,shrubs.current].forEach(m=>{if(m)m.instanceMatrix.needsUpdate=true});if(crowns.current?.instanceColor)crowns.current.instanceColor.needsUpdate=true;
  },[points]);
  useFrame(({clock})=>{if(crowns.current)crowns.current.rotation.z=Math.sin(clock.elapsedTime*.38)*.0018});
  return <group>
    <instancedMesh ref={trunks} args={[undefined,undefined,points.length]} castShadow><cylinderGeometry args={[1,1,1,5]}/><meshStandardMaterial color="#654b30" roughness={1}/></instancedMesh>
    <instancedMesh ref={crowns} args={[undefined,undefined,points.length]} castShadow><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial vertexColors roughness={.98}/></instancedMesh>
    <instancedMesh ref={shrubs} args={[undefined,undefined,points.length]} receiveShadow><icosahedronGeometry args={[1,0]}/><meshStandardMaterial color="#315f32" roughness={1}/></instancedMesh>
  </group>;
}

export function CoastalDetails(){
  const reefs:[number,number,number,number,string][]=[[-4.8,-.015,-1.65,1.4,"#42d5c2"],[-1.4,-.018,-1.65,1.15,"#32c4b9"],[2.1,-.02,-1.1,1.2,"#48d2bf"],[4.6,-.02,2.4,1.5,"#38caba"],[7.2,-.02,5.05,2.1,"#35c5b5"],[6.4,-.02,1.1,.85,"#51d9c8"],[-8.05,-.02,2.55,1.15,"#47cbbd"]];
  const rocks:[number,number,number,number][]=[[-6.9,.34,-.75,.18],[-5.2,.4,-1.5,.22],[-3.25,.42,-1.62,.2],[.1,.4,-1.48,.16],[2.9,.38,-.72,.18],[5.85,.34,.25,.2],[6.1,.18,2.05,.13],[8.4,.18,4.1,.16]];
  return <group>
    {reefs.map(([x,y,z,s,c],i)=><mesh key={`reef-${i}`} position={[x,y,z]} rotation={[-Math.PI/2,0,i*.37]} scale={[s,s*.55,1]}><circleGeometry args={[1,18]}/><meshBasicMaterial color={c} transparent opacity={.24} depthWrite={false}/></mesh>)}
    {rocks.map(([x,y,z,s],i)=><mesh key={`rock-${i}`} position={[x,y,z]} rotation={[i*.4,i*.7,i*.2]} scale={[s*1.5,s,s]} castShadow><dodecahedronGeometry args={[1,0]}/><meshStandardMaterial color={i%2?"#706b58":"#8c8066"} roughness={1}/></mesh>)}
  </group>;
}
