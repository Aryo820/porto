# DESIGN.md: MY DIGITAL WORLD

> **Design Read:** portofolio pribadi Aryo Putranto Pramudityas (Web & Mobile Developer) untuk perekrut dan calon kolaborator, dalam bahasa visual **retro-pixel developer terminal** di atas kanvas gelap hijau-hitam (default) dengan **mode terang kertas krem + aksen amber kayu** sebagai varian manual, dial **ENERGY 4 / RHYTHM 4 / MOTION 2**.

Dokumen ini adalah sumber arah visual. Implementasi token ada di `src/styles/tailwind.css`; kelas bersama ada di `src/lib/ui.ts`. Arah desain mengikuti layar Stitch "Pixel Developer Portfolio Homepage" dan dijalankan sebagai satu halaman gulir.

## 1. Identitas & Prinsip

- **Ide inti:** ruang kerja developer: mode gelap (default) menghadirkan terminal hijau mint, grid piksel 32px, dan label mesin tik piksel di atas permukaan gelap.
- **Mode terang (opsional):** ruang kerja yang sama di siang hari: kertas krem hangat untuk latar, panel, dan kartu; grid amber tipis; aksen amber-kayu, ungu, dan teal yang tetap tegas. Bukan invers otomatis: setiap token dan ilustrasi punya padanan terang yang dirancang terpisah.
- **Kesan yang dituju:** teknis, hangat, sedikit nostalgia arcade, tetapi isi dan keterbacaan tetap serius. Bukan template SaaS dan bukan dark-mode generik.
- **Satu halaman, lima section:** `#beranda` → `#tentang` → `#proyek` → `#keahlian` → `#kontak`, ditutup footer.
- **Fokus per layar:** satu elemen dominan per section (headline hero + frame workspace, judul proyek, nama di profil, judul keahlian, ajakan kontak). Sisanya meredup lewat warna `muted` dan ukuran.
- **Ritme tidak seragam:** hero 7/5 kolom, strip 2 fakta, grid proyek 2 kolom, profil + prinsip + timeline + 4 sertifikasi (grid 2×2), readout + 4 kartu tech tree, kartu form sempit (680px) → pembatas `</>` → kartu CTA lebar (840px) bergradien halus.
- **Motif identitas:** logo terminal `</>` dalam kotak berbingkai, grid piksel halus di latar, kotak status berkedip, penanda sudut 2px pada frame gambar, label `font-title` (Press Start 2P) untuk penanda kecil.

## 2. Palet & Peran

Token di `@theme` (`src/styles/tailwind.css`) dipakai lewat utility Tailwind (`bg-bg`, `bg-surface`, `text-primary`, dst.). Mode gelap memakai nilai default; mode terang menimpa token yang sama di `:root[data-theme='light']`, sehingga utility dan ilustrasi SVG ikut berganti tanpa kelas ganda.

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
| `--color-on-highlight` | `#0B1514` | Teks di atas `highlight` |
| `--color-backdrop` | `rgba(4,10,9,0.82)` | Backdrop `dialog::backdrop` (nilai terang: `rgba(43,33,24,0.55)`) |

Pasangan kontras teks yang diverifikasi AA di mode gelap: `text/bg` 17.17:1, `muted/bg` 8.57:1, `muted/surface` 7.84:1, `muted/surface-raised` 7.10:1, `primary/bg` 12.07:1, `primary/surface-raised` 10.01:1, `primary-soft/surface-raised` 11.99:1, `secondary/surface-raised` 5.65:1, `highlight/surface-raised` 10.04:1, `on-primary/primary` 12.07:1, `on-highlight/highlight` 12.12:1. Border dekoratif `#29443D` tidak dipakai sebagai satu-satunya pembeda kontrol: field form memakai `border-muted/75` (5.28:1 di atas bg) dan placeholder `placeholder:text-muted` (8.57:1 di atas bg). Kartu CTA kontak memakai overlay gradien mint→transparan→ungu di atas `surface-raised`; kontras teks terendah di atas gradien tetap AA (`text` 10.58:1, `muted` 5.28:1, `primary` 7.44:1).

### Mode terang (`:root[data-theme='light']`)

Token `@theme` yang sama ditimpa di `:root[data-theme='light']` di `src/styles/tailwind.css`; tidak ada kelas warna hardcoded di komponen.

| Token | Nilai terang | Peran |
|---|---|---|
| `--color-bg` | `#F4EDE1` | Latar halaman kertas krem, latar artwork, latar input |
| `--color-surface` | `#FBF7EF` | Header, panel, kartu dalam |
| `--color-surface-raised` | `#FFFDF8` | Kartu proyek, kartu keahlian, kartu prinsip, kartu CTA kontak |
| `--color-border` | `#D6C6AF` | Garis 1px, pemisah, bingkai dekoratif |
| `--color-primary` | `#AD4E0A` | Aksi utama, aksen aktif, status, highlight teks (amber kayu) |
| `--color-primary-soft` | `#8A3E08` | Hover tombol primary (lebih gelap saat ditekan) |
| `--color-secondary` | `#6D4BA8` | Aksen sekunder (label, ilustrasi) |
| `--color-highlight` | `#0F766E` | Aksen ketiga (peringatan, bintang, aksen visual) |
| `--color-text` | `#2B2118` | Teks utama |
| `--color-muted` | `#6B5B4A` | Teks sekunder, label, caption |
| `--color-on-primary` | `#FFF9EE` | Teks di atas `primary` |
| `--color-on-highlight` | `#FFFDF8` | Teks di atas `highlight` |
| `--color-backdrop` | `rgba(43,33,24,0.55)` | Backdrop modal terang |

Kontras mode terang yang diverifikasi AA: `text/bg` 13.53:1, `text/surface-raised` 15.49:1, `muted/bg` 5.60:1, `muted/surface-raised` 6.41:1, `primary/bg` 4.66:1, `primary/surface-raised` 5.34:1, `on-primary/primary` 5.18:1, `on-primary/primary-soft` 7.23:1, `secondary/bg` 5.60:1, `secondary/surface-raised` 6.41:1, `highlight/bg` 4.70:1, `highlight/surface-raised` 5.38:1, `on-highlight/highlight` 5.38:1. Field form memakai `border-muted/75` (3.60:1 terhadap `surface` kartu form) dan placeholder `placeholder:text-muted` (5.60:1 di atas bg). Gradien CTA kontak versi terang: `rgba(173,78,10,0.12)` → transparan → `rgba(109,75,168,0.14)`.

**Perilaku tema:** default gelap; pengguna mengganti lewat tombol toggle di header (ikon Sun/Moon, 44px, `aria-label` dinamis "Aktifkan mode terang" / "Aktifkan mode gelap"). Pilihan disimpan di `localStorage` dengan kunci `yowsdev-theme`; tidak ada pembacaan otomatis `prefers-color-scheme`. Skrip inline di `index.html` membaca kunci tersebut sebelum paint (mengatur `data-theme` dan `meta[name="theme-color"]`) agar tidak ada kilatan tema, lalu `src/lib/theme.ts` menyinkronkan state React dengan `data-theme` dan `meta[name="theme-color"]` (`#0B1514` / `#F4EDE1`). `color-scheme` mengikuti tema agar kontrol native (scrollbar, textarea resize) ikut menyesuaikan.

**Transisi Circular Reveal:** perpindahan tema (gelap → terang maupun terang → gelap) memakai View Transitions API (`document.startViewTransition`) dengan snapshot tema baru di `::view-transition-new(root)` di atas snapshot lama (`::view-transition-old(root)`). Animasi WAAPI `clip-path` mengembang dari `circle(0px at x y)` ke `circle(radius at x y)` selama `560ms` dengan easing `cubic-bezier(0.2, 0, 0, 1)` dan `fill: both`; radius dihitung ke sudut viewport terjauh dari titik asal. Titik asal diambil dari koordinat kursor/ketukan (`event.detail !== 0`), lalu di-clamp ke batas viewport; aktivasi keyboard (tanpa koordinat pointer) memakai pusat tombol toggle. State React di-commit sinkron dengan `flushSync` di dalam callback transisi dan tema diterapkan lewat `useLayoutEffect`; sebelum snapshot baru diambil, `settleVisibleImages()` menunggu gambar yang terlihat selesai decode (maksimum `250ms`) agar ilustrasi tema baru tidak berkedip. Cross-fade default dimatikan di CSS (`animation: none`, `mix-blend-mode: normal`, snapshot lama `z-index: 0`, snapshot baru `z-index: 1`). Jika View Transitions API/WAAPI tidak tersedia atau `prefers-reduced-motion: reduce` aktif, tema langsung berganti tanpa reveal. Input pointer selama overlay transisi berlangsung diabaikan browser; state React dan `localStorage` tetap konsisten setelah transisi selesai.

## 3. Tipografi

- **Konten piksel dua tingkat:** Press Start 2P (`font-display`, `font-headline`, `font-title`) untuk semua heading H1-H4 dan penanda pendek berhuruf kapital: logo "MY DIGITAL WORLD", eyebrow section, badge status, judul fakta, chip/tag, tahun, kategori, label form, CTA header. Skala: display 28px/40px (mobile 20px/30px), headline-lg 20px/30px, headline-md 14px/22px, pixel-title 14px/22px, pixel-label 14px/20px, dengan `letter-spacing: 0`. Skala diturunkan ±12,5% dari ukuran awal agar font pixel tidak terkesan kebesaran. Tidak untuk paragraf.
- **Kongtext** (`font-body`, self-hosted dari `src/assets/fonts/kongtext.ttf`): navigasi, tombol/filter, paragraf, body copy, field form, pesan status, dan footer. Ukuran body/label 14px dengan line-height 22–24px. Paragraf dibatasi `36rem` (±36 karakter) supaya baris monospace tidak terlalu panjang; header kartu kontak rata kiri di mobile dan baru center mulai `sm`. Lisensi Bitstream Vera-style oleh codeman38/zone38.net (`src/assets/fonts/kongtext-LICENSE.txt`): bebas dipakai di proyek pribadi/komersial dan di-bundle, tidak boleh dijual ulang sebagai kumpulan font.
- **Tanpa font antarmuka non-pixel:** fallback ke monospace sistem (`ui-monospace`, `'Courier New'`).
- Semua font di-host sendiri: `@fontsource/press-start-2p` dan `src/assets/fonts/kongtext.ttf`.

## 4. Aturan Teknik

### Latar & grid
- **Satu-satunya grid di latar halaman:** grid piksel 32px via dua `linear-gradient` di `body` dengan garis `rgba(103,232,165,0.035)` (mode terang: `rgba(173,78,10,0.06)`).
- Artwork proyek memakai grid 30px internal sendiri, bukan latar tambahan di section. Cover tanpa aset memakai SVG `ProjectArt` (`PixelGrid`); cover beraset memakai `ProjectCover` dengan kelas `.project-art-grid` (garis `--art-grid`: `rgba(103,232,165,0.07)` gelap, `rgba(173,78,10,0.08)` terang). Warna artwork memakai token `--art-bg`, `--art-surface`, `--art-raised`, `--art-border`, `--art-primary`, `--art-secondary`, `--art-highlight`, `--art-muted`, `--art-text` yang didefinisikan di `:root` (nilai gelap) dan `:root[data-theme='light']` (nilai terang) sehingga ilustrasi, scrim hero modal (`--project-hero-scrim`), dan gradien CTA kontak (`--contact-cta-bg`) ikut berganti tanpa duplikasi komponen.
- **Aset proyek:** `src/assets/icon/exam.png` (ExamSeal), `jagadosis.png` (JagaDosis), dan `attendio.png` (Attendio) tampil sebagai logo di atas plate persegi `#FFFDF8` ber-border dengan bayangan offset keras (`6px` di kartu, `8px` di hero modal, `8px` di frame pratinjau) dan `mix-blend-multiply` agar latar putih/corner transparan menyatu dengan plate di kedua tema. Plate berukuran `42%` lebar cover (min `104px`, maks `168px`) di kartu dan `clamp(132px, 24vw, 224px)` di hero modal; pratinjau modal proyek tanpa galeri membingkainya dalam mockup ponsel `184px`/`204px` (rasio `9:17`). Untuk JagaDosis, ExamSeal, dan Attendio, Preview modal memakai tiga tangkapan layar aplikasi asli di dalam mockup ponsel berasio `9:20` (`176px` mobile / `196px` desktop, bayangan offset keras `8px`) sebagai carousel horizontal: `src/assets/app/jagadosis-1.jpg`–`jagadosis-3.jpg` (Beranda, Riwayat, Obat), `exam-1.jpg`–`exam-3.jpg` (Pilih mode, Scan QR Ujian, Sesi Guru), dan `attendio-1.jpg`–`attendio-3.jpg` (Beranda, Riwayat, Ajukan Izin). Laundrix memakai tangkapan layar login `src/assets/laundrix.png` di dalam bingkai lanskap `16:10` (`80%` lebar cover, maks `336px`, bayangan offset keras `6px`); di modal, screenshot yang sama menjadi latar hero full-bleed dan pratinjau dalam frame browser (maks `760px`) dengan bayangan `8px`.
- Ilustrasi foto/bitmap: `hero-workspace.jpg` dan `portrait.png` untuk gelap, `wok-lightmode.jpeg` dan `light-mode.jpeg` untuk terang; dipilih di `Hero.tsx` dan `About.tsx` berdasarkan prop `theme`.
- Tidak ada noise, blob, atau gradien dekoratif.

### Bingkai, radius, elevasi
| Token | Nilai | Penggunaan |
|---|---|---|
| `--radius-sm` | `6px` | Chip, tag, input, tombol ikon, kartu dalam |
| `--radius` | `8px` | Tombol, field, item menu mobile |
| `--radius-md` | `12px` | Kartu, panel, frame gambar, dialog |
| `--radius-lg` | `14px` | Tersedia untuk panel besar |

- **Tanpa bayangan blur dan tanpa glass/blur.** Kedalaman dibangun dari tiga level permukaan (`bg` → `surface` → `surface-raised`), border 1px, dan penanda sudut 2px. Satu-satunya bayangan adalah offset keras pada plate logo dan bingkai tangkapan layar proyek (`var(--art-border)`, tanpa blur).
- Header memakai `bg-surface/95` opak 95% + border bawah, tanpa `backdrop-filter`.
- Frame gambar hero dan profil memakai penanda sudut kotak 2px (`bg-primary`) di empat sudut; kartu CTA kontak memakai penanda 8px di dalam bingkai `border-primary/60`.

### Ikon & panah
- Ikon Lucide hanya untuk fungsi literal: `ArrowRight` (lihat proyek / detail), `ArrowLeft` (kembali ke daftar proyek dari modal), `ChevronLeft`/`ChevronRight` (navigasi carousel Preview), `ArrowDown` (scroll ke proyek), `ArrowUpRight` (tautan eksternal), `Mail`, `Send`, `Menu`, `X`, `Award`, `Briefcase`, `CircleAlert`, `Lightbulb`, `Wrench`, `Moon`, `Sun` (toggle tema).
- `GitHubIcon` dan `GooglePlayIcon` adalah SVG kustom (`src/components/GithubIcon.tsx`, `src/components/GooglePlayIcon.tsx`) yang memakai `currentColor`.
- Ikon fakta singkat (proyek, belajar) adalah SVG piksel kustom di `QuickFacts.tsx` dengan stroke/fill token CSS (`--color-primary`, `--color-secondary`, `--color-highlight`, `--color-muted`), mengikuti kedua tema.
- Favicon statis memakai SVG `</>` piksel (latar gelap, aksen mint–ungu); badge pembatas `</>` di Kontak memakai token `primary`/`secondary` sehingga mengikuti tema.

### Komponen & state
- **Header:** sticky 72px, scroll-spy dengan `aria-current="location"`, CTA "LET'S TALK" (tampil ≥1280px), tombol toggle tema 44px (ikon `Sun`/`Moon`), menu mobile disclosure (Escape, klik luar, resize ≥1024px menutup; target sentuh ≥44px).
- **Tombol:** `buttonClass({ variant, size })`: `primary` (mint di mode gelap, amber-kayu di mode terang; teks `on-primary`), `secondary` (surface + border), `ghost` (surface-raised). Lift hover 1px, transisi 180–200ms `cubic-bezier(0.2,0,0,1)`.
- **Kartu proyek:** grid 2×2, `article` relative dengan cover berbingkai rasio 4:3 di atas (logo aset proyek di atas plate untuk ExamSeal, JagaDosis, Attendio; tangkapan layar login dalam bingkai 16:10 untuk Laundrix; `ProjectArt` SVG sebagai fallback proyek tanpa aset). Body berisi pill kategori (Mobile mint, Web lavender) dan tombol ikon bulat `GooglePlayIcon` di kanan (khusus JagaDosis, membuka Google Play Store di tab baru, `z-10` agar dapat diklik di atas stretched area), judul, ringkasan 2 baris (`line-clamp-2`), dan chip stack di bagian bawah. Judul adalah tombol detail dengan `after:absolute after:inset-0` sehingga seluruh kartu dapat diklik untuk membuka modal. Saat hover/focus-within, cover di-blur (`7px`), sedikit diperbesar (`1.04`), dan diredupkan (`opacity 0.6`), lalu muncul pill `bg-primary` "Lihat Detail" + `ArrowUpRight` di tengah cover; judul berubah ke `primary`, kartu terangkat `6px`, border menjadi `primary`, dan muncul glow `hover:shadow-[0_18px_36px_-18px_var(--color-primary)]`. Fokus keyboard terlihat lewat `has-[button:focus-visible]`/`has-[a:focus-visible]` outline pada kartu.
- **Filter proyek:** tombol `aria-pressed` (Semua/Mobile/Web).
- **Modal proyek:** `<dialog>` native via `showModal()`/`close()`, tanpa `role="dialog"`/`aria-modal`, ukuran `min(1080px, 100vw−32px)` × `min(820px, 100dvh−32px)`, tutup lewat tombol X (44px, selalu di kanan atas), tautan "← Semua proyek", Escape (`onCancel`), dan klik backdrop (`event.target === event.currentTarget`; backdrop `--color-backdrop`). Susunan mengikuti halaman detail proyek: (1) **hero** setinggi `252px`/`320px` berisi logo besar di atas `.project-art-grid` atau screenshot full-bleed, scrim `--project-hero-scrim` yang melebur ke `bg` di bagian bawah, serta pill kategori dan judul proyek menimpa bagian bawah hero; (2) baris atas berisi tombol "← Semua proyek" dan, khusus proyek dengan `playStoreUrl` (JagaDosis), tombol secondary "Lihat di Play Store" dengan `GooglePlayIcon` + `ArrowUpRight` yang membuka Google Play Store di tab baru; (3) tagline dan ringkasan rata kiri (maks `70ch`); (4) heading **Preview** di atas grid: untuk JagaDosis, ExamSeal, dan Attendio berupa carousel horizontal tiga mockup ponsel berisi screenshot layar aplikasi (semua muat berdampingan di desktop; di mobile menyapu per layar dengan snap dan tombol panah bulat 44px, region dapat difokus keyboard, dan status `aria-live` "Layar X dari 3"), sedangkan proyek lain berupa satu frame: mockup ponsel berlogo untuk aplikasi mobile atau frame browser untuk screenshot web; (5) kartu Masalah/Solusi 2 kolom (`bg-surface`), blok Technologies berikon `Wrench`, dan banner CTA "Diskusi via Email". Saat konten modal di-scroll, artwork hero diperbesar halus hingga `1.18×` (`--project-hero-scale` di `.project-hero-art`), lalu kembali ke `1×` saat scroll ke atas atau modal dibuka ulang; posisi scroll direset ke awal. Scroll body tidak dikunci; `dialog:modal` dan `dialog::backdrop` memakai `overscroll-behavior: contain`. Mobile: area scroll internal dan hero lebih pendek.
- **Tech tree:** tombol skill `aria-pressed`; readout `aria-live="polite"` menampilkan nama skill dan catatan praktis.
- **Kontak:** kartu form sempit (maks 680px, centered): eyebrow `TETAP TERHUBUNG`, H2 "Tinggalkan kontakmu", dua paragraf penjelas, field Nama + Email (2 kolom), Pesan, tombol "Kirim pesan", dan microcopy privasi. Pembatas horizontal dengan badge bulat `</>`. Lalu kartu CTA lebar (maks 840px) bergradien halus via `--contact-cta-bg` (mint/ungu di mode gelap, amber/ungu di mode terang) dengan penanda sudut: H3 "Punya ide atau peluang? Mari ngobrol.", tombol "Kirim Email", tombol ikon bulat 44px (GitHub), dan alamat email. Form uncontrolled dengan validasi native, submit membuka `mailto:` berisi subject/body (tanpa backend).
- **Field form:** `fieldClass` di `src/lib/ui.ts`: `bg-bg`, border `muted/75`, placeholder `text-muted`, fokus border + ring 1px `primary`.

### Gerak
- `animate-pixel-blink` (kotak status, 1.4s steps), `animate-menu-in`, `animate-modal-in`, `animate-backdrop-in`, dan zoom hero modal berbasis scroll (`scale` `1` → `1.18` mengikuti `scrollTop` 0–280px). Tidak ada animasi loop dekoratif lain.
- **Circular Reveal tema:** `560ms`, `cubic-bezier(0.2, 0, 0, 1)`, lingkaran dari titik klik/tap (fallback pusat tombol) hingga sudut terjauh viewport; diterapkan pada `::view-transition-new(root)` dan hanya berjalan saat View Transitions API tersedia.
- `prefers-reduced-motion: reduce` mematikan animasi/transisi dan smooth scroll, termasuk melewati Circular Reveal sehingga tema berganti langsung; zoom hero modal juga dinonaktifkan (`transform: none`).
- `html { scroll-behavior: smooth; scroll-padding-top: 88px }` agar anchor tidak tertutup header sticky.

### Konten & kejujuran
- Semua fakta berasal dari CV Aryo di `src/data/portfolio.ts`: 4 proyek (JagaDosis, ExamSeal, Attendio, Laundrix), pengalaman BPK Jakarta 2023 (50+ konten foto/video, Adobe Premiere Pro), S1 Sistem Informasi UBSI 2020–2024, 4 sertifikasi (2019, 2023, 2025, 2026).
- Logo proyek ExamSeal, JagaDosis, dan Attendio memakai aset gambar yang diberikan pemilik proyek (`src/assets/icon/`), sedangkan Laundrix memakai tangkapan layar login asli dari pemilik proyek (`src/assets/laundrix.png`). Preview JagaDosis, ExamSeal, dan Attendio memakai tiga tangkapan layar aplikasi asli dari pemilik proyek (`src/assets/app/jagadosis-1.jpg`–`jagadosis-3.jpg`, `exam-1.jpg`–`exam-3.jpg`, dan `attendio-1.jpg`–`attendio-3.jpg`); proyek lain memakai logo atau screenshot yang tersedia di Preview. Tidak ada video demo atau tombol play fiktif. Ilustrasi fallback cover tanpa aset adalah ilustrasi SVG dekoratif buatan sendiri, bukan tangkapan layar produk.
- Tidak ada tautan demo langsung karena proyek tidak memiliki URL publik; hanya GitHub. Tidak ada testimoni, logo klien, atau metrik karangan.

## 5. Aksesibilitas

- Skip link "Lewati ke konten utama" muncul saat fokus; `main#konten` dapat difokuskan.
- Navigasi keyboard penuh, `aria-current` scroll-spy, `aria-expanded`/`aria-controls` menu mobile, `aria-pressed` filter dan skill, `aria-live` readout skill dan status form.
- Dialog native mengelola fokus; fokus kembali ke pemicu saat ditutup.
- Fokus terlihat: outline 2px `primary` offset 2px secara global; kartu proyek memakai outline pada kartu.
- Toggle tema dapat dijangkau keyboard, punya `aria-label` + `title` yang menyebut aksi berikutnya, dan area sentuh 44px.
- Target sentuh minimal 44px pada kontrol interaktif; kontras teks AA di kedua tema (lihat bagian 2).

## 6. Peta File

- `src/styles/tailwind.css`: token `@theme` (warna, font, ukuran teks, radius, spacing, easing, animasi), token tema terang + artwork/hero modal/CTA (`:root[data-theme='light']`), kelas `.project-art-grid`, `.project-hero-scrim`, `.project-hero-art`, aturan `::view-transition-old/new(root)` untuk Circular Reveal, keyframes, `@layer base` (body + grid piksel, fokus, dialog overscroll, reduced motion).
- `src/lib/theme.ts`: tipe `Theme` & `ThemeOrigin`, kunci `yowsdev-theme`, `getInitialTheme`, `applyTheme`, `storeTheme`, `revealTheme`, `settleVisibleImages`.
- `src/App.tsx`: state tema, sinkronisasi `data-theme`/`localStorage` via `useLayoutEffect`, `getRevealOrigin`, dan `toggleTheme` yang memanggil `revealTheme` dengan commit `flushSync`.
- `src/lib/ui.ts`: `buttonClass`, `container`, `section`, `tagClass`, `pixelLabel`, `fieldClass`.
- `src/lib/projectMedia.ts`: peta aset proyek (`projectAssets`) berisi `src`, `kind` (`logo`/`screenshot`), `logoPadding` opsional, dan `previews` opsional (daftar `{ src, alt }` untuk carousel JagaDosis, ExamSeal, dan Attendio).
- `src/data/portfolio.ts`: seluruh konten terstruktur dari CV (`navLinks`, `projects` + `track`, `heroStats`, `techRail`, `skillGroups`, `certifications`, `contact`).
- `src/components/`: `Header`, `Hero`, `QuickFacts`, `Projects`, `ProjectCover`, `ProjectArt`, `ProjectModal`, `About`, `Skills`, `Contact`, `Footer`, `GithubIcon`.
- `src/assets/hero-workspace.jpg`, `src/assets/portrait.png`: ilustrasi mode gelap. `src/assets/wok-lightmode.jpeg`, `src/assets/light-mode.jpeg`: ilustrasi mode terang. `src/assets/icon/exam.png`, `jagadosis.png`, `attendio.png`: logo aset proyek; `src/assets/laundrix.png`: tangkapan layar login Laundrix; `src/assets/app/jagadosis-1.jpg`–`jagadosis-3.jpg`, `exam-1.jpg`–`exam-3.jpg`, dan `attendio-1.jpg`–`attendio-3.jpg`: tangkapan layar aplikasi JagaDosis, ExamSeal, dan Attendio untuk carousel Preview.
- `index.html`: meta `color-scheme` (`dark light`), `theme-color`, dan skrip inline anti-kilat tema.
- `src/assets/fonts/kongtext.ttf`, `src/assets/fonts/kongtext-LICENSE.txt`: font body pixel (Kongtext) dan lisensinya.
- `public/favicon.svg`: ikon terminal piksel.
