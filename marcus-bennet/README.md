# Luthfiansyah Ridwan Kuswanto — Engineering Portfolio

Portfolio pribadi berbahasa Inggris untuk mahasiswa Teknik Telekomunikasi Politeknik Negeri Semarang. Dibangun dengan React, Vite, TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Framer Motion, hls.js, dan React Router.

## Menjalankan secara lokal

```sh
pnpm install --store-dir .pnpm-store
pnpm dev --host localhost --port 5173 --strictPort
```

Buka http://localhost:5173/. Untuk memeriksa TypeScript dan membuat hasil produksi:

```sh
pnpm build
pnpm preview
```

Hasil build berada di `dist/`. Phase 2 hanya implementasi dan pengujian lokal; belum dipublikasikan.

## Struktur konten

| File | Konten |
| --- | --- |
| `src/data/profile.ts` | Identitas, biografi, bidang bergantian, foto, CV, kontak, media sosial, Mux ID |
| `src/data/education.ts` | Pendidikan dan nilai |
| `src/data/experience.ts` | Pengalaman, tanggung jawab, logo, dokumentasi |
| `src/data/skills.ts` | Enam kelompok keterampilan |
| `src/data/projects.ts` | Proyek engineering dan creative, kontribusi, cover, galeri, tautan |
| `src/data/gallery.ts` | Dokumentasi untuk galeri parallax dan lightbox |
| `src/data/certificates.ts` | Kursus, penerbit, berkas dan tautan verifikasi opsional |
| `src/data/achievements.ts` | Penghargaan IPEC dan peran pribadi |
| `src/data/types.ts` | Bentuk data TypeScript |

`src/Index.tsx` mengatur urutan bagian. Komponen di `src/components/` menangani presentasi. `src/index.css` dan `tailwind.config.js` menyimpan sistem visual.

Konten bersumber dari `../Data_Diri_Kasaran.md` dan CV yang disediakan pemilik. Rentang pengalaman mengikuti Markdown: ION Network Februari–Juli 2026 dan POLIREVO Desember 2024–Agustus 2026. PDF asli masih menyebut “Present” pada pengalaman tersebut; berkas tidak diubah. IPK diberi keterangan Semester 5. Entri Cisco merupakan penyelesaian kursus Networking Academy, bukan sertifikasi profesional CCNA.

## Memperbarui aset

Letakkan berkas di `public/assets/`, kemudian isi path URL pada data terkait (tanpa awalan `public`). Berkas yang belum tersedia menggunakan placeholder netral. Tidak ada foto stok yang diklaim sebagai dokumentasi pribadi.

| Folder | Isi yang disiapkan |
| --- | --- |
| `profile/` | `profile-formal.jpg` aktif; `profile-casual.jpg` alternatif |
| `resume/` | `luthfiansyah-cv.pdf` untuk lihat dan unduh CV |
| `logos/` | Logo ION Network dan POLIREVO; PNG transparan atau SVG |
| `education/` | Aset pendidikan bila diperlukan |
| `experience/` | Foto magang dan kegiatan organisasi |
| `projects/chrononode/`, `projects/smart-tracker/`, `projects/hexapod/` | Cover dan dokumentasi engineering |
| `projects/documentary/`, `projects/olivia/` | Cover dan dokumentasi karya multimedia |
| `gallery/` | Foto kegiatan untuk galeri |
| `certificates/` | Gambar pratinjau, PDF sertifikat kursus |
| `achievements/` | Foto, sertifikat, dokumentasi IPEC |
| `videos/` | Aset video lokal bila kelak diperlukan |

Contoh pengisian logo di `src/data/experience.ts`:

```ts
logo: { src: '/assets/logos/ion-network.png', alt: 'ION Network logo' },
gallery: [
  { src: '/assets/experience/ion-network-01.jpg', alt: 'Deskripsi faktual foto', caption: 'Keterangan kegiatan' },
],
```

Untuk sertifikat, isi `image.src` untuk pratinjau gambar, `file` untuk PDF, dan `verificationUrl` hanya bila tautannya tersedia. Jangan memasukkan PDF sebagai `image.src`. Tanggal penerbitan tetap kosong hingga terverifikasi. Tautan video/repository proyek dimasukkan ke `resources` dengan `label` dan `url`.

Untuk proyek baru, tambahkan satu objek ke `projects.ts` dengan `slug` unik. Empat proyek pertama dengan `featured: true` tampil dalam bento; proyek lain dapat dibuka lewat “View All Projects”. Statistik engineering, sertifikat, dan IPEC dihitung dari data.

## Interaksi dan animasi

- Loader 000–100, kata Connect / Build / Create, dan progress gradient.
- Hero dua baris, GSAP reveal, bidang bergantian, navigasi pill dan smooth scroll.
- Accordion keterampilan, detail pengalaman/proyek/kredensial, serta resume HTML dengan CV asli.
- Bento 7/5/5/7, hover blur, gradient border, parallax dua kolom dan marquee footer.
- Lightbox dengan sebelumnya/berikutnya, tombol panah keyboard, Escape, fokus kembali, dan scroll halaman dikunci saat modal terbuka.
- Parameter URL seperti `?project=chrononode` atau `?view=resume` membuka detail yang sesuai.
- Preferensi reduced motion menonaktifkan autoplay, rotasi bidang, marquee dan parallax. Tablet/ponsel memakai galeri biasa untuk menjaga keterbacaan. Parallax aktif mulai 1024 px.

## Video dan sumber eksternal

ID Mux template asli tetap dipertahankan. Stream dan thumbnail sebelumnya mengembalikan HTTP 403; foto hutan template berfungsi sebagai latar cadangan. Untuk video aktif, ganti `playbackId` dengan ID Mux publik yang dapat diakses. Google Fonts dan latar cadangan membutuhkan internet. HLS dimuat secara terpisah dan playback menangani kegagalan serta visibilitas halaman.

Backup sebelum Phase 2 berada di `../backups/portfolio-before-phase2-20261209-144709.zip`. Backup mengecualikan `node_modules`, `dist`, dan cache paket.

## Integrasi aset Phase 3 — 11 Desember 2026

Fokus tahap ini adalah Experience ION Network/POLIREVO dan galeri. Berkas asli di folder induk tidak diubah. Salinan di `public/assets` diperiksa menggunakan SHA-256 dan identik dengan sumber, termasuk resolusi, rasio aspek, dan metadata gambar.

- ION Network: logo, foto penggunaan dashboard perangkat jaringan, foto kelompok di ruang perangkat jaringan.
- POLIREVO: logo, kegiatan elektronik, dua foto robot KRSRI, satu desain PCB, satu skematik rangkaian, dan satu layout PCB tambahan.
- Galeri: foto kelompok ION, kegiatan elektronik POLIREVO, desain PCB POLIREVO, prototipe Smart Tracker, kegiatan editing video, serta portrait IPEC 2. Aset yang sama dirujuk kembali tanpa duplikasi berkas.
- Dokumentasi dan galeri menggunakan `object-contain` untuk menampilkan seluruh gambar tanpa distorsi/pemotongan. Dokumentasi pada modal menyediakan tautan `View image` ke berkas asli yang disalin.
- Padding pada logo menjaga emblem POLIREVO tetap utuh dalam bingkai template. Timing GSAP, parallax, reveal, hover, dan navigasi lightbox dipertahankan.

Aset sertifikat, medali, logo pendidikan, dan dokumentasi proyek lain juga ditemukan di folder induk, tetapi belum dipasang ke bagian di luar cakupan Experience/galeri pada batch awal ini. ChronoNode, OLIVIA X, dan Dicoding kemudian dilengkapi pada batch lanjutan di bawah. Foto editing digunakan dengan keterangan umum tanpa mengasumsikan judul proyek tertentu.

Backup sebelum integrasi: `../backups/portfolio-before-phase3-20261211.zip`. Daftar pemetaan sumber/salinan beserta checksum tersedia untuk pemeriksaan lokal di `../tmp/phase3-asset-manifest.json`.

Pemeriksaan lokal Phase 3: TypeScript dan build berhasil; logo/foto Experience serta keenam gambar lightbox dapat dimuat. Desktop 1440 px dan ponsel 375/320 px diperiksa tanpa overflow horizontal pada tampilan yang diuji. Navigasi berikutnya/sebelumnya, Escape, pengembalian fokus, dan pembukaan gambar PCB 1302×947 piksel juga diperiksa. Browser pengujian memakai reduced motion. Perbaikan khusus mode ini memastikan kolom galeri masuk alur halaman sehingga tidak menimpa bagian Credentials; konfigurasi parallax normal tetap sama.

### Batch lanjutan: ChronoNode, OLIVIA X, dan Dicoding

- ChronoNode menggunakan salinan identik `Dokumentasi Projek ChronoNode ai generated.jpeg` sebagai cover dan dokumentasi. Label `AI-generated visualization` ditampilkan pada kartu dan detail. Gambar asli 1344×756 tetap utuh.
- Thumbnail OLIVIA X menampilkan judul “Junk Food” dari detik 00:03 video `Dokumentasi video lomba OLIVIA 2025.mp4`. Detail memuat tiga frame pada 00:20 (adegan), 01:55 (infografik), dan 03:08 (kredit). Frame turunan disimpan sebagai PNG 1920×1080 dengan rasio 16:9; video sumber 4K tidak diubah.
- Tombol `Watch Video` membuka tautan Google Drive yang diberikan pemilik. Video sekitar 583 MB tetap berada di folder sumber dan tidak disertakan dalam bundle/public, sehingga pengunjung tidak memuat video besar ketika membuka portofolio.
- Entri Dicoding Data Visualization menggunakan pratinjau halaman pertama dan tombol `View Certificate` ke PDF asli dua halaman. Tanggal terbit 10 Februari 2024, berlaku sampai 10 Februari 2027, dan URL verifikasi `https://www.dicoding.com/certificates/4EXGK30LDZRL` diambil dari sertifikat. Verifikasi publik juga cocok dengan ID dan tanggal tersebut.
- Cover dan dokumentasi menggunakan `object-contain`. Warna, tipografi, reveal, hover, dan transisi modal template dipertahankan. Placeholder entri lain tetap tersedia.

Pemeriksaan batch ini: `pnpm build` berhasil. Desktop 1440×900 dan ponsel 375×812 serta 320×740 diperiksa di pratinjau lokal tanpa overflow horizontal pada tampilan yang diuji. Cover dan seluruh gambar detail berhasil dimuat; gambar galeri terbuka pada resolusi penuh, video Drive berhasil diputar, PDF asli terbuka dengan dua halaman, dan tombol verifikasi membuka halaman Dicoding. Tidak ada error/warning console pada sesi pemeriksaan akhir. Browser memakai reduced motion; animasi penuh tidak diuji secara visual dalam sesi ini. Belum deploy.

Backup sebelum batch ini: `../backups/portfolio-before-phase3-project-assets-20261211.zip`. Checksum sumber disimpan di `../tmp/phase3-project-assets-checksums.json`; ketiga berkas sumber tetap identik dengan checksum awal dan salinan JPEG/PDF identik dengan sumbernya.

### Placeholder lanjutan

Smart Tracker: dua foto prototipe, PCB dan skematik. KRSRI: dua robot, PCB dan skematik dari aset Experience. Senyum di Usia Senja: thumbnail resmi. CCNA ITN, SRWE, Linux Unhatched: preview, PDF asli dan tanggal terbit dari dokumen. IPEC 2024/2025/2026: preview dan berkas penghargaan asli. Manifest sumber/salinan: `../tmp/remaining-assets/manifest.json`; seluruh 17 salinan identik dengan sumber. Build lulus; galeri desktop dan ponsel serta pembukaan PDF penghargaan diperiksa lokal. Estetika dan kode animasi tidak diubah. Belum deploy. ENSA, video Smart Tracker, dan tautan film dokumenter dilengkapi pada tahap berikutnya.


## Phase 4 - Bahasa EN / ID

Bahasa pertama adalah Inggris. Pilihan disimpan dengan key `portfolio-language` di localStorage; kegagalan baca/tulis tidak menghalangi pergantian bahasa dalam sesi berjalan.

- `src/i18n/id.ts`: kamus terjemahan Indonesia. Key adalah teks Inggris asli, value adalah terjemahannya. Tambahkan pasangan di sini saat memperbarui konten. Nama proyek, institusi, organisasi, dan judul resmi sertifikat tetap dalam bentuk aslinya.
- Teks Inggris berasal dari `src/data/*.ts` dan label komponen. Pemanggilan `tr(...)` menerjemahkan teks saat render tanpa mengganti identitas data, slug, route, atau key komponen.
- `src/i18n/Language.tsx`: context React, fungsi terjemahan, label dinamis, tombol EN/ID, pembaruan lang/title/meta description, serta penjagaan posisi scroll.
- `src/i18n/preferences.ts`: pembacaan dan penyimpanan pilihan dengan fallback EN.
- `scripts/check-language.cjs`: pemeriksaan preferensi pertama, persistensi, nilai tidak valid, serta storage yang ditolak/tidak tersedia. Jalankan `node scripts/check-language.cjs` dari folder aplikasi.

Pilihan bahasa tersedia di navbar desktop, di bawah tombol hero ponsel, dan di dalam modal. Tombol native mendukung Tab/Enter/Space dan aria-pressed. Bahasa berubah tanpa refresh, mengulang loader, atau menutup modal; berkas PDF dan teks tertanam pada media tidak diterjemahkan.

ENSA ditambahkan sebagai penyelesaian kursus bertanggal 24 Februari 2026, lengkap dengan PDF asli dan pratinjau. Video Smart Tracker 53,7 detik disalin utuh ke `public/assets/projects/smart-tracker/demo.mp4`, dapat diputar di modal (controls, playsInline, preload none, tanpa autoplay) atau dibuka tersendiri. Senyum di Usia Senja menautkan video YouTube yang diberikan pemilik.

Validasi: TypeScript dan production build berhasil; tes preferensi lolos. Kedua bahasa diperiksa pada 320, 375, 768, 1024, 1440, dan 1920 piksel. Modal dan scroll halaman bertahan saat bahasa diganti, pilihan ID bertahan setelah refresh, Tab tetap berada dalam modal, serta Enter/Space dapat mengganti bahasa. Video lokal berhasil diputar dan tautan YouTube membuka judul film yang benar. Peringatan bundle Vite di atas 500 kB masih ada. Hanya pratinjau lokal, belum deploy.
