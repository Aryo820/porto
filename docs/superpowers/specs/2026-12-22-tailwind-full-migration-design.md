# Desain: Migrasi Penuh Styling ke Tailwind CSS v4

- Tanggal: 2026-12-22
- Status: menunggu persetujuan
- Topik: mengganti seluruh CSS komponen dengan utility Tailwind di TSX (opsi B)

## 1. Intent & Why

Pemilik project ingin portofolio ini memakai Tailwind CSS secara penuh: styling ditulis sebagai utility class di TSX, tidak ada lagi file CSS per komponen. Alasan: perubahan tampilan cukup dilakukan langsung di komponen, dan token desain punya satu sumber di theme Tailwind.

Hasil akhir yang diharapkan: tampilan, layout, animasi, dan interaksi **identik** dengan kondisi sekarang di semua breakpoint dan state, sementara `src/styles/` hanya berisi satu file entry Tailwind (theme + base global).

## 2. Goals, Non-Goals, Anti-Goals

**Goals**
- Pasang Tailwind CSS v4 lewat plugin Vite resmi (`@tailwindcss/vite`).
- Pindahkan token desain dari `:root` di `base.css` ke blok `@theme` di `src/styles/tailwind.css`.
- Ubah seluruh styling 9 file CSS (4.698 baris, 508 blok selector) menjadi utility Tailwind di TSX, dengan arbitrary value bila nilainya tidak ada di theme.
- Pola yang berulang (container, tombol, tag, icon tile, section head) memakai helper class-string bertipe di TS, bukan disalin manual.
- Hapus semua file CSS lama beserta import-nya.
- Perbarui `DESIGN.md` (peta file dan aturan teknik) agar sesuai arsitektur baru.

**Non-goals**
- Tidak ada redesign, perubahan copy, atau perubahan konten `portfolio.ts`.
- Tidak ada perubahan logika komponen (state, efek, aksesibilitas, keyboard handling).
- Tidak ada dark mode, fitur baru, atau ganti library.
- Tidak menambah dependency runtime baru; hanya 2 devDependency Tailwind.

**Anti-goals**
- Visual drift sekecil apa pun (posisi, ukuran, warna, radius, bayangan, animasi).
- Class Tailwind yang dirakit dinamis (`bg-${warna}`) sehingga tidak ter-generate scanner.
- Sisa CSS lama/import mati setelah migrasi.
- Menghilangkan focus ring, reduced-motion, atau perilaku keyboard yang sudah ada.

## 3. Fakta & Batasan

- Stack: Vite 8.4.3, React 19.3.1, TypeScript ~6.0.3, Node 24.16. Tailwind terbaru 4.3.5.
- Project **bukan git repo**; git 2.49 tersedia. Baseline commit wajib dibuat sebelum perubahan pertama.
- Kondisi CSS saat ini:
  - `base.css` (435) di-import `main.tsx`; 8 file lain di-import komponen pemiliknya: `header.css` (284), `hero.css` (331), `about.css` (477), `experience.css` (509), `contact.css` (443), `projects.css` (522), `footer.css` (167), `workbench.css` (1.530).
  - `workbench.css` adalah yang terberat: 174 blok selector, mencakup UI workbench plus 3 mockup preview (JagaDosis, ExamSeal, Attendio, Web Laundry) yang juga dirender `WorkbenchPreviews.tsx`.
  - `projects.css` mencakup grid proyek, modal `<dialog>`, dan `.project-art` (layout SVG dari `ProjectArt.tsx`; isi SVG memakai atribut presentasi, bukan CSS).
- Breakpoint yang dipakai (semua max-width kecuali satu range): 1240, 1160, 1020, 980, 960, 900, 820, 780, 700, 600, 580, 380, 370, 360, 350, plus range `min-width: 961px and max-width: 1160px`.
- 7 keyframes (`rise-in`, `soft-in`, `preview-in`, `modal-in`, `backdrop-in`, `menu-in`, `orbit-turn`), 13 deklarasi `animation`.
- 114 literal warna unik; token inti ada di `:root`, sisanya nilai satu-off di mockup/ilustrasi.
- 57 ukuran font unik (banyak `clamp()` dan ukuran kecil mockup).
- Selector rumit: `::before`/`::after` dekoratif, `:has()`, `[aria-selected='true']`, `.is-*` state flags, `:not(:last-child)`, `:hover`/`:focus-visible`/`:active`, `@keyframes`, `mask-image`, `backdrop-filter`.
- Class dinamis di TSX: `phone--${tone}`, `wb-stack__dot--${(index % 3) + 1}`, `icon-tile--${groupTones[group.id]}`; state flag `is-scrolled`, `is-open`, `is-active`, `is-copied`, `is-visible`, `is-error`, `is-pending`.
- Inline style yang ada: CSS custom property `--tint` dan `--stagger` di kartu proyek (`Projects.tsx`), `backgroundColor: project.tint` di bar modal (`ProjectModal.tsx`), dan `textarea.style.*` untuk fallback copy (tidak disentuh).
- Verifikasi browser: Chrome dan Edge terpasang; cache browser Playwright ada, Playwright belum jadi dependency project. Tooling screenshot akan dijalankan dari folder temp di luar repo.
- Tailwind v4 menargetkan browser modern (Chrome 111+, Safari 16.4+, Firefox 128+). Diterima untuk portofolio pribadi.

## 4. Pendekatan yang Dipertimbangkan

| Opsi | Isi | Alasan ditolak/dipilih |
|---|---|---|
| A | Tailwind berdampingan dengan CSS lama | Ditolak pemilik: ingin migrasi penuh |
| **B (dipilih)** | Semua styling jadi utility Tailwind di TSX; CSS hanya entry Tailwind (theme + base global) | Pilihan pemilik |
| B1 | Utility murni inline di semua tempat, tanpa abstraksi | Ditolak: `.btn` dipakai 8 tempat dengan 4 varian, `.container` 8 tempat, `.section-head` 3 section; disalin manual berisiko drift |
| **B2 (dipilih, cara membangun B)** | Token di `@theme`, pola berulang jadi helper class-string di TS, sisanya utility langsung di JSX | Class string tetap literal (terbaca scanner Tailwind), tidak ada CSS komponen |
| B3 | `@utility` custom di CSS untuk tombol/tag dsb. | Ditolak: mempertahankan abstraksi CSS yang justru ingin dihapus |

## 5. Desain Teknis

### 5.1 Setup

- `npm i -D tailwindcss @tailwindcss/vite` (versi 4.x).
- `vite.config.ts`: tambahkan `tailwindcss()` dari `@tailwindcss/vite` di `plugins` bersama `react()`.
- File baru `src/styles/tailwind.css`:
  ```css
  @import "tailwindcss";
  @theme { /* token */ }
  @keyframes ... { /* keyframes yang dipakai lewat arbitrary animate */ }
  @layer base { /* global reset/behavior yang tidak bisa jadi utility */ }
  ```
- `src/main.tsx` meng-import `./styles/tailwind.css` (menggantikan `base.css`). Import CSS di 8 komponen dihapus.
- Tidak ada `tailwind.config.*`; konfigurasi sepenuhnya di CSS (cara v4).

### 5.2 Token `@theme`

Token inti dari `:root` dipetakan 1:1 dengan nama semantik yang sama:

- **Warna** (`--color-*`): `paper`, `paper-deep`, `surface`, `ink`, `ink-soft`, `ink-mute`, `line`, `line-strong`, `cobalt`, `cobalt-deep`, `cobalt-soft`, `lime`, `lime-soft`, `on-dark`, `on-dark-soft`, `on-cobalt-soft`, `sky`, `peach`, `lavender`, nilai persis seperti `:root` sekarang (termasuk rgba untuk `line` dan `line-strong`). `--focus-ring` dihapus sebagai token terpisah; base layer memakai `var(--color-cobalt)`.
- **Font** (`--font-*`): `display`, `body`, `mono` dengan stack yang sama persis.
- **Radius** (`--radius-*`): override `sm: 12px`, `md: 20px`, `lg: 28px`, `xl: 40px`; tambah `pill: 999px`, `circle: 50%`. Namespace default tidak di-reset; `rounded-full` tetap tersedia.
- **Shadow** (`--shadow-*`): `elev-1`, `elev-2`, `elev-3` dengan nilai yang sama.
- **Easing** (`--ease-*`): `snap: cubic-bezier(0.22, 1, 0.36, 1)`. Dinamai `snap` karena `--ease-out` bentrok dengan default Tailwind.
- **Spacing** (`--spacing-*`): `gutter: clamp(20px, 4vw, 32px)`, `section: clamp(76px, 8.5vw, 116px)` -> `px-gutter`, `py-section`.
- **Container** (`--container-*`): `site: 1200px` -> `max-w-site`.
- **Text** (`--text-*`): `h2: clamp(2.05rem, 3.8vw, 3.35rem)`, `h3: clamp(1.35rem, 2vw, 1.75rem)` -> `text-h2`, `text-h3`.
- **Animasi** (`--animate-*`): `preview-in`, `modal-in`, `backdrop-in`, `menu-in`, `orbit-turn` (satu nilai tetap). `rise-in` punya 5 kombinasi durasi/delay berbeda sehingga ditulis sebagai arbitrary `animate-[rise-in_..._both]` per elemen. Semua `@keyframes` didefinisikan di luar `@theme` agar selalu ter-emit.
- **Tidak ditokenkan**: 100+ warna dan puluhan ukuran font satu-off milik mockup/ilustrasi memakai arbitrary value (`text-[0.8125rem]`, `bg-[#eef1ea]`, `bg-white/72`). Token hanya untuk nilai yang memang bagian design system di `DESIGN.md`.
- **Breakpoint**: tidak ada `--breakpoint-*` baru. Ambang max-width dipertahankan persis dengan varian arbitrary `max-[Npx]:`; range memakai `min-[961px]:max-[1160px]:`; `motion-reduce:` untuk override lokal.

### 5.3 Base Layer Global (`src/styles/tailwind.css`)

Hanya aturan yang memang global dan tidak bisa jadi utility di JSX:

- `html`: `scroll-behavior: smooth`, `scroll-padding-top: 96px`, text-size-adjust.
- `body`: `min-height: 100dvh`, background paper, color ink, `font-family` body, `font-size: 1rem`, `line-height: 1.65`, antialiased, `overflow-x: clip`.
- `body:has(dialog[open]) { overflow: hidden }`.
- Heading `h1-h4`: font display, weight 700, line-height 1.05, letter-spacing -0.03em, `text-wrap: balance`; `p { text-wrap: pretty }`.
- `::selection` (lime/ink) dan `:focus-visible` global (`outline: 3px solid var(--color-cobalt); outline-offset: 3px`).
- `[hidden] { display: none !important }` bila preflight tidak mencakup perilaku identik.
- Kompensasi preflight v4: tombol dapat `cursor: pointer` lagi (v4 default-nya `cursor: default`).
- `@media (prefers-reduced-motion: reduce)`: matikan smooth scroll dan durasi animasi/transisi global, sama seperti sekarang.

Semua aturan lain (termasuk `.skip-link`, `.sr-only` -> utility bawaan `sr-only`, `.container`, `.section`, `.btn*`, `.tag`, `.icon-tile*`, `.section-head*`) keluar dari base dan menjadi utility/helper. `.site-main:focus { outline: none }` menjadi `focus:outline-none` di `App.tsx`.

### 5.4 Helper Bersama (`src/lib/ui.ts`)

Class-string literal dan bertipe; tanpa dependency baru (tidak perlu `clsx`/`tailwind-merge`).

- `container`: `mx-auto w-full max-w-[calc(1200px+2*var(--spacing-gutter))] px-gutter`.
- `buttonClass({ variant, size? })`: varian `primary | ghost | lime | outline-light`, ukuran `md | sm`; mencakup base (inline-flex, min-height, padding, border, radius pill, font, transisi, hover lift, active, `[&_svg]` transition).
- `tagClass`: inline-flex, min-height 28px, padding, border, radius pill, bg `#eef1ea`, font body 0.75rem 600.
- `iconTileClass(tone)`: `cobalt | lime | ink`, 44×44, radius sm.
- Section head: `sectionHead`, `sectionHeadDark`, `sectionHeadTitle`, `sectionHeadLead`, `sectionKicker`, `sectionKickerDark` (struktur di Projects, About, Experience identik; DOM tidak diubah).
- Nama helper dan pembagian file boleh disesuaikan builder selama tetap: class string literal, diekspor dari TS, dipakai lintas komponen, tanpa CSS.

### 5.5 Aturan Pemetaan CSS -> Tailwind

1. **Satu section = satu commit.** CSS lama bersifat *unlayered*, sedangkan utility Tailwind ada di `@layer utilities`; menurut aturan cascade, CSS unlayered menang atas layered. Karena itu, saat sebuah section dimigrasi, class lama harus diganti seluruhnya dan aturannya dihapus di commit yang sama. Jangan menaruh utility pada elemen yang masih memakai class lama.
2. **State**: `is-scrolled`/`is-open`/`is-active` -> atribut `data-*` + varian `data-*:` atau string kondisional literal; `[aria-selected='true']` -> `aria-selected:`; `[aria-current]` -> `aria-*:`; `[open]` -> `open:`; `.is-copied` dsb. -> `data-*:`; `:has()` pada kartu proyek -> varian `has-[...]` (atau `group`/`peer` bila lebih tepat). Semua class tetap literal utuh.
3. **Class dinamis**: `phone--${tone}`, `wb-stack__dot--${n}`, `icon-tile--${tone}` diganti peta lookup objek (`Record<Tone, string>`) berisi class string lengkap. Dilarang konkatenasi fragmen class Tailwind saat runtime.
4. **Pseudo-element**: `::before`/`::after` dekoratif -> `before:`/`after:` dengan `content-['']`, posisi/ukuran/warna sebagai utility.
5. **Breakpoint**: `@media (max-width: Npx)` -> `max-[Npx]:`; range -> `min-[961px]:max-[1160px]:`; `prefers-reduced-motion` -> `motion-reduce:`.
6. **Animasi**: `animation:` -> `animate-*` atau arbitrary `animate-[...]`; delay lewat arbitrary `[animation-delay:...]` bila tidak digabung di shorthand; easing memakai `var(--ease-snap)`.
7. **Background/efek kompleks**: grid/dot/gradient/mask/backdrop-filter memakai arbitrary value (`bg-[radial-gradient(...)]`, `[mask-image:...]`, `backdrop-blur-[18px]`, `backdrop-saturate-[1.3]`, `before:bg-[linear-gradient(...)]`). Untuk gradient sangat panjang boleh dipecah ke konstanta TS di file yang sama.
8. **Inline CSS variables**: `--tint` dan `--stagger` tetap di-set lewat `style`; dikonsumsi sebagai `bg-[var(--tint)]` dan `[animation-delay:var(--stagger)]` (atau `[animation:...var(--stagger)...]`). `backgroundColor: project.tint` di modal boleh tetap.
9. **SVG & komponen kecil**: `SparkMark`, `BrandMark`, `QrPattern`, `GithubIcon` tetap menerima `className`; call site mengirim utility string. Isi `ProjectArt.tsx` yang berupa SVG atribut tidak diubah kecuali `className="project-art"` -> utility layout gambar (`block h-auto w-full`). `QrPattern` mengikuti utility yang dikirim pemanggil.
10. **Arbitrary value**: spasi diganti underscore; nilai hex/rgba satu-off ditulis apa adanya; `!important` hanya di base layer global.
11. **Aksesibilitas dipertahankan**: urutan `focus-visible` outline, target sentuh minimal 44px, `sr-only`, atribut ARIA, dan reduced-motion tidak boleh hilang.

### 5.6 Perubahan File

**Baru**
- `src/styles/tailwind.css` (entry Tailwind: import, `@theme`, keyframes, base layer).
- `src/lib/ui.ts` (helper class-string bersama).

**Diubah**
- `package.json`, `package-lock.json`, `vite.config.ts`.
- `src/main.tsx` (import tailwind.css).
- `src/App.tsx` (skip-link, main focus).
- `src/components/`: `Header.tsx`, `Hero.tsx`, `About.tsx`, `Experience.tsx`, `Projects.tsx`, `ProjectModal.tsx`, `Contact.tsx`, `Footer.tsx`, `Workbench.tsx`, `WorkbenchPreviews.tsx`, serta call site `className` di `ProjectArt.tsx`; `BrandMark.tsx`, `SparkMark.tsx`, `QrPattern.tsx`, `GithubIcon.tsx` hanya bila perlu.
- `DESIGN.md`: bagian 6 (Peta File) dan catatan teknik (token kini di `@theme`, tidak ada CSS komponen, helper di `src/lib/ui.ts`).

**Dihapus**
- `src/styles/base.css`, `about.css`, `contact.css`, `experience.css`, `footer.css`, `header.css`, `hero.css`, `projects.css`, `workbench.css`.

**Tidak disentuh**
- `src/data/portfolio.ts`, `index.html`, `public/`, `anti-slop/` (dokumen historis), `dist/` (di-build ulang).

### 5.7 Urutan Migrasi & Gerbang Paritas

0. **Baseline**: `git init`, commit semua file awal. Jalankan dev server, ambil screenshot baseline, catat hasil build/lint awal.
1. **Fondasi**: setup Tailwind + `tailwind.css` (token, keyframes, base layer) + `src/lib/ui.ts`; `main.tsx` pindah import; `App.tsx` pakai utility skip-link/main. CSS section lama belum disentuh; class lama di komponen tetap jalan. Verifikasi halaman utuh tanpa perubahan visual.
2. **Migrasi section** dengan urutan dari risiko kecil: `Footer` -> `Header` -> `Hero` -> `About` -> `Experience` -> `Contact` -> `Projects` (+ `ProjectModal`, `ProjectArt`) -> `Workbench` (+ `WorkbenchPreviews`, `QrPattern`). Tiap section: ganti JSX, hapus file CSS section itu, build, diff screenshot semua viewport, cek state interaktif section, commit.
3. **Pembersihan & dokumentasi**: pastikan `src/styles/` hanya berisi `tailwind.css`, tidak ada import CSS tersisa, tidak ada file mati; update `DESIGN.md`.
4. **Verifikasi akhir**: build, lint, paritas screenshot penuh, click-through semua elemen interaktif, Delivery Gate.

### 5.8 Strategi Verifikasi

- **Paritas visual otomatis**: screenshot full-page sebelum vs sesudah pada 12 lebar viewport yang mewakili tiap band breakpoint: 1440, 1100, 990, 940, 890, 760, 640, 590, 500, 375, 365, 355 px. Emulasi `prefers-reduced-motion: reduce` + tunggu font/animasi selesai agar deterministik. Diff piksel dihitung otomatis (ambang 0%; selisih antialiasing sekecil mungkin diperiksa manual). Screenshot dan skrip disimpan di folder temp di luar repo, bukan dependency project.
- **State interaktif** (screenshot + pemeriksaan manual di beberapa viewport):
  - Header: scroll state (`is-scrolled`/sticky), nav active, mobile menu buka/tutup (tombol, Escape), link CV.
  - Workbench: 3 tab (klik, `ArrowLeft`/`ArrowRight`/`Home`/`End`), panel `hidden`, counter.
  - Projects: hover/focus kartu, modal buka (klik), tutup (tombol, Escape, klik backdrop), fokus kembali ke pemicu.
  - Contact: tombol copy email/phone/GitHub + toast (sukses dan gagal), link mailto/WA/GitHub.
  - Footer: link navigasi dan "Ke atas".
  - Global: skip link, fokus keyboard terlihat (`Tab`), reduced-motion.
- **Gerbang kode**: `npm run build` dan `npm run lint` bersih; grep memastikan tidak ada import `styles/*.css` lama; verifikasi CSS hasil build memuat utility dari peta dinamis (mis. warna `phone--*` dan dot stack); konsol browser tanpa error.
- **Catatan tool**: Playwright dijalankan via `npx` dari folder temp (cache browser sudah ada); jika gagal, fallback ke Chrome/Edge headless langsung. Tidak ada dependency test yang ditambahkan ke `package.json`.

## 6. Risiko & Mitigasi

| Risiko | Mitigasi |
|---|---|
| Cascade layer: CSS lama (unlayered) mengalahkan utility | Migrasi per section secara atomik; hapus aturan CSS lama di commit yang sama |
| Preflight v4 mengubah default (cursor tombol, placeholder, border) | Kompensasi di `@layer base`; diff screenshot menangkap sisanya |
| Class dinamis tidak ter-generate scanner | Peta lookup literal; verifikasi di CSS hasil build + screenshot |
| Nama token bentrok dengan default Tailwind (`--ease-out`, `--radius-*`) | Easing dinamai `ease-snap`; radius sengaja override skala default sesuai DESIGN.md |
| Arbitrary variant / shorthand rawan salah tulis | Verifikasi hasil build dan paritas per section; stack variant diuji di build |
| Class string sangat panjang di mockup workbench | Konstanta TS per file untuk grup yang berulang; tanpa konkatenasi runtime |
| Tidak ada git | `git init` + baseline commit sebelum perubahan; commit per section untuk rollback |
| Over-tokenisasi warna mockup | Token hanya untuk design system; mockup pakai arbitrary value |

## 7. Yang Diserahkan ke Builder

- Struktur akhir `src/lib/ui.ts` (nama fungsi, apakah dipecah per domain) selama tetap class-string literal dan tanpa dependency baru.
- Pilihan antara `data-*:` variant vs string kondisional literal untuk tiap state flag, selama class tetap literal dan perilaku sama.
- Penulisan skrip screenshot/diff di folder temp dan ambang toleransi antialiasing.
- Detail urutan utility di dalam class string dan pemecahan konstanta untuk mockup yang sangat panjang.
- Teknik verifikasi varian spesifik (`not-last:`, `has-[...]`, stacked `min-[961px]:max-[1160px]:`) di build nyata; bila tidak ter-emit, gunakan arbitrary variant yang ekuivalen.
