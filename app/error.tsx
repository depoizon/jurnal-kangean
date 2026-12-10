"use client";
import Link from "next/link";
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="error-page"><span>〰</span><h1>Ombak sedang tinggi.</h1><p>Bagian ini belum dapat dimuat. Informasi lain tetap aman.</p><button onClick={reset}>Coba lagi</button><Link href="/">Kembali ke beranda</Link></main>}
