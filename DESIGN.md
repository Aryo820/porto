# DESIGN.md: Workbench Editorial

> **Design Read** (Reading this as): portofolio pribadi untuk perekrut dan calon kolaborator tim produk, dalam bahasa visual **Workbench Editorial** (meja kerja teknis di atas kertas terang), dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

Dokumen ini adalah sumber arah visual. `antislop` dipakai sebagai filter; warna, font, layout, dan gerak di bawah dipilih untuk identitas Aryo, bukan default template.

## 1. Identitas & Prinsip

- **Ide inti:** meja kerja seorang Web & Mobile Developer. Kertas terang sebagai kanvas baca, blok tinta gelap sebagai ruang kerja fokus, kobalt sebagai aksi utama, dan lime sebagai stabilo/penanda.
- **Kesan yang dituju:** rapi, teknis, hangat, dan percaya diri. Bukan startup SaaS, bukan dark-mode "tech" generik.
- **Fokus per layar:** satu elemen dominan (headline hero atau workbench di beranda; judul section di bawahnya), sisanya meredup secara hierarki.
- **Ritme tidak seragam:** hero dua kolom dengan workbench, proyek grid 2x2, tentang split profil + papan keahlian, pengalaman split kartu gelap/lime lalu grid 4 sertifikasi, kontak panel kobalt + kartu putih, footer tinta.
- **Motif identitas:** tanda bintang empat titik (SparkMark) + penanda wajik kecil (kotak berotasi 45°) yang berulang di logo, label, dan bullet.

## 2. Palet & Peran

Token di bawah didefinisikan di blok `@theme` pada `src/styles/tailwind.css` dan dipakai lewat utility Tailwind (`bg-paper`, `text-ink`, `bg-cobalt`, `text-lime`, dst.).

| Token `@theme` | Nilai | Peran |
|---|---|---|
| `--color-paper` | `#F4F6F0` | Latar utama kertas |
| `--color-paper-deep` | `#EAEEE4` | Latar section "Tentang" agar ritme bernapas |
| `--color-ink` | `#0E1F1A` | Teks utama, section gelap, footer |
| `--color-ink-soft` | `#43564F` | Teks paragraf sekunder |
| `--color-ink-mute` | `#53645D` | Label meta kecil |
| `--color-cobalt` | `#1F3BE0` | Aksi utama, aksen, panel kontak |
| `--color-lime` | `#D8F36A` | Stabilo, status, highlight |
| `--color-surface` | `#FFFFFF` | Kartu di atas kertas |

Pasangan kontras yang diverifikasi AA: `ink-soft` di `paper-deep` 6.65:1, `ink-mute` di `paper` 5.76:1, `cobalt` di `paper` 6.99:1, putih di `cobalt` 7.61:1, `lime` di `ink` 13.78:1, `on-dark-soft` di `ink` 9.76:1. Tidak ada teks di atas gradien.

## 3. Tipografi

- **Bricolage Grotesque Variable** untuk display/heading: berkarakter editorial, cukup ekspresif untuk judul besar tanpa kehilangan keterbacaan.
- **Plus Jakarta Sans Variable** untuk body: bentuk humanis, nyaman untuk paragraf Bahasa Indonesia yang panjang.
- **JetBrains Mono Variable** hanya untuk metadata pendek (label, indeks, periode, tech rail), bukan judul besar, agar terasa seperti anotasi meja kerja.
- Alasan singkat: tiga peran jelas (display, baca, anotasi), semuanya di-host sendiri via Fontsource.

## 4. Aturan Teknik (Purpose-Gate)

### Tekstur & grid (R-07)
- **Satu-satunya grid di latar halaman:** latar grid hero (68px, utilitas di `Hero.tsx`) karena hero adalah "meja kerja" dan grid memandu mata ke workbench.
- **Dot grid 18–20px** hanya di latar workbench (pseudo `before:`), bingkai artwork kartu proyek, dan visual modal proyek: bingkai ilustrasi proyek agar artwork terbaca sebagai mockup, bukan wallpaper.
- Dihapus dari Tentang, Pengalaman, Kontak, dan Footer. Tidak ada cincin konsentris dekoratif di latar section.

### Ikon (R-04)
- Ikon Lucide dipakai hanya untuk fungsi literal: Mail, Phone, Copy, Check, Download, Send, FileText, Menu, X, GraduationCap, Briefcase, Clapperboard, Award, Smartphone, Code2, PenTool, Plus, Bell, dan ikon navigasi di mockup.
- **SparkMark** (`src/components/SparkMark.tsx`) adalah gambar milik situs (empat sinar), bukan `Sparkles` generik. Dipakai di logo (`BrandMark`), workbench, panel kontak, dan kartu pendidikan sebagai motif identitas.
- Tidak ada ikon AI generik (robot, orb, magic) sebagai ikon fitur.

### Panah (R-08)
- Panah hanya dipakai jika arahnya sesuai aksi: `ArrowDown` pada "Lihat proyek" (menuju section di bawah) dan "Jejak belajar"; `ArrowUp` pada "Ke atas"; `ArrowUpRight` hanya untuk tautan eksternal GitHub.
- CTA dalam halaman ("Ajak kerja sama", "Diskusikan proyek serupa") dan tombol kartu proyek tidak memakai panah. Badge panah bulat di kartu proyek dihapus.

### Badge & label (R-09)
- Tidak ada pil eyebrow di atas heading section. Judul section berbicara sendiri.
- Satu label konteks datar dipertahankan: teks mono `Pengalaman & sertifikasi` di atas judul puitis "Belajar terus, lalu dipraktikkan." (helper `sectionKicker` di `src/lib/ui.ts`, tanpa pil, border, atau dot).
- Pil yang tersisa hanya fungsional: tag teknologi, indeks proyek, tahun sertifikasi, periode, counter workbench, status ketersediaan, dan toast.

### Elevasi & bayangan (R-12, R-13)
Hanya tiga level, semuanya bayangan tinta netral (tanpa glow berwarna):

| Token | Nilai | Dipakai di |
|---|---|---|
| `--shadow-elev-1` | `0 1px 2px rgba(14,31,26,.04), 0 6px 16px rgba(14,31,26,.06)` | Permukaan diam: header (atas), kartu proyek, papan keahlian, kartu profil, panel kontak, kartu kontak |
| `--shadow-elev-2` | `0 4px 10px rgba(14,31,26,.06), 0 16px 36px rgba(14,31,26,.1)` | Terangkat/overlay: header saat scroll/menu, mobile menu, hover kartu proyek, copy toast, workbench hero |
| `--shadow-elev-3` | `0 24px 64px rgba(4,12,30,.34)` | Hanya dialog modal studi kasus |

- Tombol varian `primary` dan `lime` (`buttonClass` di `src/lib/ui.ts`) datar (tanpa bayangan berwarna).
- Kartu di section gelap (pengalaman) tanpa bayangan; kedalaman dari kontras warna dan border.
- Glow tersisa hanya pada indikator status "Terbuka untuk peluang" (halo 4px) dan ring avatar hero; keduanya penanda status kecil, bukan dekorasi kartu.
- Di dalam mockup workbench, bayangan internal dipangkas drastis; tersisa bayangan bingkai perangkat (phone & browser) dan kartu stack mengambang sebagai bagian ilustrasi.
- Ilustrasi proyek di kartu dan modal memakai bingkai serta latar artwork sendiri tanpa drop-shadow.

### Radius (R-11)
| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-sm` | `12px` | Ikon tile, tombol ikon, link menu mobile, badge kecil, skip link, fokus link |
| `--radius-md` | `20px` | Panel dalam: highlight pengalaman, kartu sertifikasi, footer keahlian, mobile menu, kontak card di mobile, toast saat wrap |
| `--radius-lg` | `28px` | Kartu & panel utama: proyek, profil, keahlian, pengalaman, modal, workbench, panel kontak mobile, footer mobile |
| `--radius-xl` | `40px` | Panel kontak desktop dan lengkung atas footer desktop |
| `--radius-pill` | `999px` | Tombol, tag, pil status/indeks/tahun, link navigasi |
| `--radius-circle` | `50%` | Avatar, tombol tutup/toggle, ikon bulat, dot |

- Pengecualian yang disengaja: (1) isi mockup workbench memakai radius bebas karena bagian dari ilustrasi produk; (2) penanda wajik dekoratif 7–8px memakai sudut 2px sebagai bentuk geometris, bukan permukaan komponen.

### Glass / blur (R-10)
- **Header** adalah satu-satunya permukaan kaca: `backdrop-filter: blur(18px) saturate(1.3)` dengan latar 84–95% opak. Alasan: header fixed harus tetap terbaca saat konten berwarna (workbench kobalt, section tinta, panel kobalt) bergulir tepat di bawahnya.
- **Backdrop modal** memakai `blur(5px)` sebagai scrim gelap di belakang dialog, bukan glass pada kartu atau modal.
- Tidak ada blur di kartu, sidebar, atau panel lain.

### Gerak (MOTION 2 / R-19)
- `rise-in` bertahap di hero (copy lalu workbench) memandu urutan baca; `preview-in` saat ganti tab workbench menandai konten baru; `modal-in`/`backdrop-in` menjelaskan dialog muncul; orbit putus-putus di potret adalah aksen hidup; hover lift pada kartu dan tombol memberi umpan balik.
- `prefers-reduced-motion: reduce` mematikan semua animasi/transisi dan menghentikan smooth scroll.

### Tema (R-21, R-34)
- Situs hanya light theme dengan blok gelap sebagai komposisi (Pengalaman, Footer, kartu profil, panel kontak kobalt). Tidak ada toggle tema karena tidak ada dark mode yang diklaim; blok gelap adalah bagian dari arah "kertas + meja kerja", bukan dark-mode default.

### Konten & kejujuran (R-17, R-18, R-38)
- Semua fakta (IPK 3.73, 50+ konten BPK, 4 proyek, pengalaman BPK Jakarta 2023, pendidikan 2020–2024, 4 sertifikasi) berasal dari CV Aryo.
- Ilustrasi antarmuka di workbench dan kartu proyek adalah mockup dekoratif buatan sendiri, bukan tangkapan layar produk; teks `sr-only` menjelaskannya.
- Tidak ada testimoni, logo klien, atau metrik karangan.

## 5. Aksesibilitas

- Skip link, navigasi keyboard penuh, `aria-current` scroll-spy, tab workbench dengan `←/→/Home/End`, modal `<dialog>` native (Esc, klik backdrop, fokus kembali ke pemicu), target sentuh minimal 44px, fokus terlihat dengan outline 3px, dan kontras teks AA.

## 6. Peta File

- `src/styles/tailwind.css`: satu-satunya file CSS. Berisi `@import "tailwindcss"`, token `@theme` (warna, font, radius, elevasi, `--spacing-gutter`, `--spacing-section`, `--container-site`, `--text-h2`/`--text-h3`, `--ease-snap`, `--animate-*`), keyframes, dan `@layer base` (body, fokus, `[hidden]`, kursor tombol, reduced motion).
- `src/components/*.tsx`: markup dan utility Tailwind langsung per section; tidak ada CSS per komponen.
- `src/lib/ui.ts`: helper kelas bersama (`buttonClass`, `iconTileClass`, `container`, `section`, `tagClass`, `sectionHead`, `sectionHeadTitle`, `sectionHeadLead`, `sectionKicker`, dst.).
- `src/components/SparkMark.tsx`: tanda sinar identitas; `BrandMark.tsx`: logo.
- `src/data/portfolio.ts`: seluruh konten terstruktur dari CV.
