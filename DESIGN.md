# DESIGN.md: MY DIGITAL WORLD

> **Design Read:** portofolio pribadi Aryo Putranto Pramudityas (Web & Mobile Developer) untuk perekrut dan calon kolaborator, dalam bahasa visual **retro-pixel developer terminal** di atas kanvas gelap hijau-hitam, dial **ENERGY 4 / RHYTHM 4 / MOTION 2**.

Dokumen ini adalah sumber arah visual. Implementasi token ada di `src/styles/tailwind.css`; kelas bersama ada di `src/lib/ui.ts`. Arah desain mengikuti layar Stitch "Pixel Developer Portfolio Homepage" dan dijalankan sebagai satu halaman gulir.

## 1. Identitas & Prinsip

- **Ide inti:** ruang kerja developer di malam hari — terminal hijau mint, grid piksel 32px, dan label mesin tik piksel di atas permukaan gelap.
- **Kesan yang dituju:** teknis, hangat, sedikit nostalgia arcade, tetapi isi dan keterbacaan tetap serius. Bukan template SaaS dan bukan dark-mode generik.
- **Satu halaman, lima section:** `#beranda` → `#proyek` → `#tentang` → `#keahlian` → `#kontak`, ditutup footer.
- **Fokus per layar:** satu elemen dominan per section (headline hero + frame workspace, judul proyek, nama di profil, judul keahlian, ajakan kontak). Sisanya meredup lewat warna `muted` dan ukuran.
- **Ritme tidak seragam:** hero 7/5 kolom, strip 2 fakta, grid proyek 2 kolom, profil + prinsip + timeline + 4 sertifikasi (grid 2×2), readout + 4 kartu tech tree, kartu form sempit (680px) → pembatas `</>` → kartu CTA lebar (840px) bergradien halus.
- **Motif identitas:** logo terminal `</>` dalam kotak berbingkai, grid piksel halus di latar, kotak status berkedip, penanda sudut 2px pada frame gambar, label `font-title` (Press Start 2P) untuk penanda kecil.

## 2. Palet & Peran

Token di `@theme` (`src/styles/tailwind.css`) dipakai lewat utility Tailwind (`bg-bg`, `bg-surface`, `text-primary`, dst.).

| Token `@theme` | Nilai | Peran |
|---|---|---|
| `--color-bg` | `#0B1514` | Latar halaman, latar artwork, latar input |
| `--color-surface` | `#111F1C` | Header, panel, kartu dalam |
| `--color-surface-raised` | `#172824` | Kartu proyek, kartu keahlian, kartu prinsip, kartu CTA kontak |
| `--color-border` | `#29443D` | Garis 1px, pemisah, bingkai dekoratif |
| `--color-primary` | `#67E8A5` | Aksi utama, aksen aktif, status, highlight teks |
| `--color-primary-soft` | `#A7F3D0` | Hover tombol primary, tagline proyek |
| `--color-secondary` | `#A78BFA` | Aksen sekunder (label, ilustrasi) |
| `--color-highlight` | `#FACC15` | Aksen ketiga (peringatan, bintang, aksen visual) |
| `--color-text` | `#F3F7F5` | Teks utama |
| `--color-muted` | `#A3B4AE` | Teks sekunder, label, caption |
| `--color-on-primary` | `#0B1514` | Teks di atas `primary` |

Pasangan kontras teks yang diverifikasi AA: `text/bg` 17.17:1, `muted/bg` 8.57:1, `muted/surface` 7.84:1, `muted/surface-raised` 7.10:1, `primary/bg` 12.07:1, `primary/surface-raised` 10.01:1, `primary-soft/surface-raised` 11.99:1, `secondary/surface-raised` 5.65:1, `highlight/surface-raised` 10.04:1, `on-primary/primary` 12.07:1. Border dekoratif `#29443D` tidak dipakai sebagai satu-satunya pembeda kontrol: field form memakai `border-muted/60` (3.67:1 di atas surface) dan placeholder `text-muted/70` (4.74:1 di atas bg). Kartu CTA kontak memakai overlay gradien mint→transparan→ungu di atas `surface-raised`; kontras teks terendah di atas gradien tetap AA (`text` 10.58:1, `muted` 5.28:1, `primary` 7.44:1).

## 3. Tipografi

- **Konten piksel dua tingkat:** Press Start 2P (`font-display`, `font-headline`, `font-title`) untuk semua heading H1–H4 dan penanda pendek berhuruf kapital — logo "MY DIGITAL WORLD", eyebrow section, badge status, judul fakta, chip/tag, tahun, kategori, label form, CTA header. Skala: display 28px/40px (mobile 20px/30px), headline-lg 20px/30px, headline-md 14px/22px, pixel-title 14px/22px, pixel-label 14px/20px, dengan `letter-spacing: 0`. Skala diturunkan ±12,5% dari ukuran awal agar font pixel tidak terkesan kebesaran. Tidak untuk paragraf.
- **Kongtext** (`font-body`, self-hosted dari `src/assets/fonts/kongtext.ttf`): navigasi, tombol/filter, paragraf, body copy, field form, pesan status, dan footer. Ukuran body/label 14px dengan line-height 22–24px. Paragraf dibatasi `36rem` (±36 karakter) supaya baris monospace tidak terlalu panjang; header kartu kontak rata kiri di mobile dan baru center mulai `sm`. Lisensi Bitstream Vera-style oleh codeman38/zone38.net (`src/assets/fonts/kongtext-LICENSE.txt`): bebas dipakai di proyek pribadi/komersial dan di-bundle, tidak boleh dijual ulang sebagai kumpulan font.
- **Tanpa font antarmuka non-pixel:** fallback ke monospace sistem (`ui-monospace`, `'Courier New'`).
- Semua font di-host sendiri: `@fontsource/press-start-2p` dan `src/assets/fonts/kongtext.ttf`.

## 4. Aturan Teknik

### Latar & grid
- **Satu-satunya grid di latar halaman:** grid piksel 32px via dua `linear-gradient` di `body` dengan garis `rgba(103,232,165,0.035)`.
- Artwork proyek memakai grid 30px internal sendiri di dalam SVG (`PixelGrid`), bukan latar tambahan di section.
- Tidak ada noise, blob, atau gradien dekoratif.

### Bingkai, radius, elevasi
| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-sm` | `6px` | Chip, tag, input, tombol ikon, kartu dalam |
| `--radius` | `8px` | Tombol, field, item menu mobile |
| `--radius-md` | `12px` | Kartu, panel, frame gambar, dialog |
| `--radius-lg` | `14px` | Tersedia untuk panel besar |

- **Tanpa bayangan dan tanpa glass/blur.** Kedalaman dibangun dari tiga level permukaan (`bg` → `surface` → `surface-raised`), border 1px, dan penanda sudut 2px.
- Header memakai `bg-surface/95` opak 95% + border bawah, tanpa `backdrop-filter`.
- Frame gambar hero dan profil memakai penanda sudut kotak 2px (`bg-primary`) di empat sudut; kartu CTA kontak memakai penanda 8px di dalam bingkai `border-primary/60`.

### Ikon & panah
- Ikon Lucide hanya untuk fungsi literal: `ArrowRight` (lihat proyek / detail), `ArrowUpRight` (tautan eksternal), `Mail`, `Send`, `Menu`, `X`, `Award`, `Briefcase`, `CircleAlert`, `Lightbulb`, `Wrench`.
- `GitHubIcon` adalah SVG kustom (`src/components/GithubIcon.tsx`).
- Ikon fakta singkat (proyek, belajar) adalah SVG piksel kustom di `QuickFacts.tsx` dengan palet mint/purple/abu/kuning.
- Logo terminal dan favicon memakai SVG `</>` piksel dengan latar `surface-raised` dan border mint.

### Komponen & state
- **Header:** sticky 72px, scroll-spy dengan `aria-current="location"`, CTA "LET'S TALK" (tampil ≥1280px), menu mobile disclosure (Escape, klik luar, resize ≥1024px menutup; target sentuh ≥44px).
- **Tombol:** `buttonClass({ variant, size })` — `primary` (mint, teks gelap), `secondary` (surface + border), `ghost` (surface-raised). Lift hover 1px, transisi 180–200ms `cubic-bezier(0.2,0,0,1)`.
- **Kartu proyek:** grid 2×2, `article` relative dengan cover ilustrasi berbingkai rasio 4:3 di atas; body berisi pill kategori (Mobile mint, Web lavender), tombol ikon bulat panah dengan stretched area `after:absolute after:inset-0` untuk membuka modal, judul, ringkasan 2 baris (`line-clamp-2`), dan chip stack di bagian bawah. Fokus keyboard terlihat lewat `has-[button:focus-visible]` outline pada kartu. Hover mengangkat kartu 4px dan border menjadi `primary`.
- **Filter proyek:** tombol `aria-pressed` (Semua/Mobile/Web) + hitungan `role="status"`.
- **Modal proyek:** `<dialog>` native via `showModal()`/`close()`, tanpa `role="dialog"`/`aria-modal`, tutup lewat tombol X, Escape (`onCancel`), dan klik backdrop (`event.target === event.currentTarget`). Tampilan berupa background ilustrasi `ProjectArt` full-bleed dengan scrim gradien gelap dan teks overlay (tagline, judul, ringkasan rata kanan-kiri, kartu Masalah/Solusi, blok Technologies berikon `Wrench`, dan banner CTA "Diskusi via Email") agar tidak penuh. Scroll body tidak dikunci; `dialog:modal` dan `dialog::backdrop` memakai `overscroll-behavior: contain`. Mobile: area scroll internal.
- **Tech tree:** tombol skill `aria-pressed`; readout `aria-live="polite"` menampilkan nama skill dan catatan praktis.
- **Kontak:** kartu form sempit (maks 680px, centered): eyebrow `TETAP TERHUBUNG`, H2 "Tinggalkan kontakmu", dua paragraf penjelas, field Nama + Email (2 kolom), Pesan, tombol "Kirim pesan", dan microcopy privasi. Pembatas horizontal dengan badge bulat `</>`. Lalu kartu CTA lebar (maks 840px) bergradien mint/ungu halus dengan penanda sudut: H3 "Punya ide atau peluang? Mari ngobrol.", tombol "Kirim Email", tombol ikon bulat 44px (GitHub), dan alamat email. Form uncontrolled dengan validasi native, submit membuka `mailto:` berisi subject/body (tanpa backend).
- **Field form:** `fieldClass` di `src/lib/ui.ts` — `bg-bg`, border `muted/60`, fokus border + ring 1px `primary`.

### Gerak
- `animate-pixel-blink` (kotak status, 1.4s steps), `animate-menu-in`, `animate-modal-in`, `animate-backdrop-in`. Tidak ada animasi loop dekoratif lain.
- `prefers-reduced-motion: reduce` mematikan animasi/transisi dan smooth scroll.
- `html { scroll-behavior: smooth; scroll-padding-top: 88px }` agar anchor tidak tertutup header sticky.

### Konten & kejujuran
- Semua fakta berasal dari CV Aryo di `src/data/portfolio.ts`: 4 proyek (JagaDosis, ExamSeal, Attendio, Web Laundry), pengalaman BPK Jakarta 2023 (50+ konten foto/video, Adobe Premiere Pro), S1 Sistem Informasi UBSI 2020–2024, 4 sertifikasi (2019, 2023, 2025, 2026).
- Ilustrasi proyek adalah SVG dekoratif buatan sendiri, bukan tangkapan layar produk.
- Tidak ada tautan demo langsung karena proyek tidak memiliki URL publik; hanya GitHub. Tidak ada testimoni, logo klien, atau metrik karangan.

## 5. Aksesibilitas

- Skip link "Lewati ke konten utama" muncul saat fokus; `main#konten` dapat difokuskan.
- Navigasi keyboard penuh, `aria-current` scroll-spy, `aria-expanded`/`aria-controls` menu mobile, `aria-pressed` filter dan skill, `aria-live` readout skill dan status form.
- Dialog native mengelola fokus; fokus kembali ke pemicu saat ditutup.
- Fokus terlihat: outline 2px `primary` offset 2px secara global; kartu proyek memakai outline pada kartu.
- Target sentuh minimal 44px pada kontrol interaktif; kontras teks AA (lihat bagian 2).

## 6. Peta File

- `src/styles/tailwind.css`: token `@theme` (warna, font, ukuran teks, radius, spacing, easing, animasi), keyframes, `@layer base` (body + grid piksel, fokus, dialog overscroll, reduced motion).
- `src/lib/ui.ts`: `buttonClass`, `container`, `section`, `tagClass`, `pixelLabel`, `fieldClass`.
- `src/data/portfolio.ts`: seluruh konten terstruktur dari CV (`navLinks`, `projects` + `track`, `heroStats`, `techRail`, `skillGroups`, `certifications`, `contact`).
- `src/components/`: `Header`, `Hero`, `QuickFacts`, `Projects`, `ProjectArt`, `ProjectModal`, `About`, `Skills`, `Contact`, `Footer`, `GithubIcon`.
- `src/assets/hero-workspace.jpg`, `src/assets/portrait.png`: aset ilustrasi.
- `src/assets/fonts/kongtext.ttf`, `src/assets/fonts/kongtext-LICENSE.txt`: font body pixel (Kongtext) dan lisensinya.
- `public/favicon.svg`: ikon terminal piksel.
