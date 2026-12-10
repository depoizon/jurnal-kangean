"use client";
import { Share2 } from "lucide-react";
export function ShareButton({title}:{title:string}){const share=async()=>{if(navigator.share)await navigator.share({title,url:location.href});else await navigator.clipboard.writeText(location.href)};return <button className="share-button" onClick={share}><Share2/> Bagikan</button>}
