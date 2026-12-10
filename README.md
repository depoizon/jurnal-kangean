# Jurnal Kangean

Portal jurnal, informasi, wisata, dan peta 3D interaktif untuk Kepulauan Kangean. Peta menampilkan geometri pulau yang dibuat secara prosedural dengan React Three Fiber dan Three.js.

## Tampilan hasil

![Beranda Jurnal Kangean dengan navigasi, tombol Jelajah 3D, dan pulau di atas laut](docs/preview.webp)

Cuplikan menampilkan bagian pembuka dan peta pulau. Gunakan **Jelajah 3D** untuk membuka pengalaman peta. Menu seperti Wisata, Kuliner, Budaya, dan Berita menampilkan konten jurnal. Entri contoh di `data/` bisa diganti dengan konten terverifikasi.

## Menjalankan proyek

Gunakan Node.js 22.13 atau lebih baru.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk memeriksa versi produksi:

```bash
npm run build
npm run start
```

## Struktur penting

- `app/` — halaman utama, halaman detail dinamis, metadata, dan penanganan error.
- `components/three/` — terrain, laut, vegetasi instanced, desa, kapal, hotspot, kamera, dan atmosfer.
- `components/ui/` — intro, navigasi, kontrol peta/audio, serta panel lokasi.
- `components/home/` — susunan jurnal dan portal beranda.
- `data/` — seluruh konten demo dalam berkas terpisah.
- `lib/store.ts` — state peta, kamera, lokasi, audio, dan mode performa.

## Mengganti dan memverifikasi data

Edit berkas di `data/`. Setiap entri lokasi memakai struktur `ContentItem` dari `data/types.ts`. Jangan isi jadwal, tarif, kontak, koordinat geografis, atau fasilitas tanpa sumber yang dapat diperiksa.

- Ubah `verified` menjadi `true` hanya setelah pemeriksaan.
- Isi `source` dengan sumber yang jelas.
- Perbarui `lastUpdated` setiap kali informasi diperiksa.
- Kosongkan field yang belum diketahui; antarmuka akan menampilkan status belum diverifikasi.

## Mengganti bentuk pulau

Outline pulau utama berada di `components/three/IslandTerrain.tsx` sebagai pasangan koordinat pada `mainOutline`. Outline hasil penelusuran SVG/GeoJSON dapat dinormalisasi lalu menggantikan array tersebut. Pulau kecil menggunakan bentuk terpisah dan posisi relatif terhadap pulau utama.

Gambar referensi tidak dimuat sebagai tekstur. Gunakan referensi hanya untuk menelusuri siluet, proporsi, susunan pulau, warna, vegetasi, dan suasana.

## Memasukkan model GLB/GLTF

1. Letakkan model berlisensi jelas di `public/models/`.
2. Kompres model dengan Draco atau Meshopt.
3. Buat komponen baru di `components/three/` dan muat dengan `useGLTF` dari `@react-three/drei`.
4. Gunakan `Suspense`, LOD, dan dispose material/geometri jika model dapat berganti.
5. Tambahkan model ke `KangeanScene.tsx` tanpa menghapus fallback prosedural.

## Performa dan aksesibilitas

- DPR dibatasi maksimal 1.5; mode hemat performa mengurangi pohon, bayangan, dan antialiasing.
- WebGL yang tidak tersedia mendapat peta ilustratif serta konten HTML lengkap.
- `prefers-reduced-motion` menonaktifkan fly-through panjang dan animasi scroll berat.
- Audio mati secara default dan hanya aktif setelah tindakan pengguna.
- Semua navigasi dan kontrol utama memiliki label serta dapat digunakan dengan keyboard.

## Catatan konten

Konten awal berlabel **Data Demo** atau **Kerangka Editorial**. Website tidak boleh dipakai sebagai sumber tunggal untuk perjalanan, layanan publik, jadwal transportasi, atau kondisi lapangan.
