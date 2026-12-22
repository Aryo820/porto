# Migrasi Penuh Styling ke Tailwind CSS v4 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ganti seluruh CSS komponen portofolio (9 file, 4.698 baris) dengan utility Tailwind CSS v4 di TSX, dengan tampilan dan perilaku yang identik.

**Architecture:** Tailwind v4 via `@tailwindcss/vite`; token desain di blok `@theme` dalam `src/styles/tailwind.css`; global reset/behavior di `@layer base`; pola berulang memakai helper class-string bertipe di `src/lib/ui.ts`; sisanya utility literal di JSX. Selama transisi, `base.css` lama diimpor ke `layer(components)` agar element selector-nya tidak mengalahkan utility; tiap section dimigrasi atomik (ganti JSX + hapus file CSS-nya) lalu diverifikasi dengan screenshot diff.

**Tech Stack:** Vite 8.4.3, React 19.3.1, TypeScript ~6.0.3, Tailwind CSS 4.3.5 + `@tailwindcss/vite` 4.3.5, Node 24.16, Playwright (dijalankan dari folder temp, bukan dependency project).

**Spec:** `docs/superpowers/specs/2026-12-22-tailwind-full-migration-design.md`

## Global Constraints

- Tidak ada redesign: nilai warna, font, radius, shadow, spacing, easing, breakpoint, durasi animasi harus sama persis dengan CSS lama.
- Tidak menambah dependency runtime; hanya devDependency `tailwindcss` dan `@tailwindcss/vite`.
- Dilarang konkatenasi class Tailwind saat runtime (`bg-${x}`); semua class dinamis lewat peta lookup literal.
- Setelah selesai, `src/styles/` hanya berisi `tailwind.css`; tidak ada file CSS komponen atau import CSS di komponen.
- `DESIGN.md` diperbarui agar sesuai arsitektur baru; `src/data/portfolio.ts`, `index.html`, `public/`, `anti-slop/` tidak disentuh.
- Setiap task berakhir dengan `npm run build` dan `npm run lint` bersih, screenshot diff 0 piksel di 12 viewport, dan satu commit.
- Ambang breakpoint dipertahankan persis: `max-[Npx]:` untuk max-width (1240, 1160, 1020, 980, 960, 900, 820, 780, 700, 600, 580, 380, 370, 360, 350), `min-[961px]:max-[1160px]:` untuk range, `motion-reduce:` untuk override lokal.
- Aksesibilitas dipertahankan: focus-visible outline 3px offset 3px, target sentuh ≥44px, `sr-only`, atribut ARIA, keyboard handling, reduced-motion.
- Jangan menyentuh logika state/efek/event handler komponen; hanya styling (className, atribut data/aria yang menopang varian, dan helper class).

## Review Focus

- Dialog modal proyek: buka via klik kartu, tutup via tombol/Esc/klik backdrop, fokus kembali ke pemicu, dan `::backdrop` tetap gelap blur 5px.
- Tombol copy kontak (email, phone, GitHub): state copied/error/toast tetap berubah dan `textarea.style` fallback tidak berubah.
- Reduced-motion: dengan `prefers-reduced-motion: reduce`, tidak ada animasi/transisi yang tersisa berjalan dan smooth scroll mati.
- Breakpoint sempit (350–380px, 580–600px): tidak ada overflow horizontal atau teks keluar container setelah utility menggantikan max-width queries.
- Focus-visible keyboard pada kartu proyek (`:has()`), link nav, tab workbench, dan tombol tetap terlihat.

---

### Task 0: Baseline & safety net

**Files:**
- Create (di luar repo): `C:\Users\MSI 1650\AppData\Local\Temp\opencode\tailwind-migration\` berisi `shots.mjs`, `diff.mjs`, `before/`, `after/`, `diff/`.
- Modify (git metadata saja): `git init` + commit baseline.

**Interfaces:**
- Produces: repo git dengan commit baseline; skrip `shots.mjs <outDir>` yang menangkap screenshot full-page pada 12 lebar (1440, 1100, 990, 940, 890, 760, 640, 590, 500, 375, 365, 355) dengan `prefers-reduced-motion: reduce`, plus state: `menu-390.png` (mobile menu terbuka), `modal-1440.png` (modal proyek pertama terbuka), `tab2-1440.png` dan `tab3-1440.png` (tab workbench kedua/ketiga); skrip `diff.mjs <beforeDir> <afterDir>` yang melaporkan jumlah piksel beda per file dan menulis gambar diff.

- [ ] **Step 1: Inisialisasi git & commit baseline**

Jalankan di `E:\web\portofolio`:
```powershell
git init
git add -A
git commit -m "chore: baseline before tailwind migration"
```
Pastikan `node_modules/`, `dist/` tidak ikut (tambah `.gitignore` berisi `node_modules`, `dist` bila belum ada).

- [ ] **Step 2: Pastikan baseline build & lint bersih**

Run: `npm run build` lalu `npm run lint`
Expected: keduanya sukses tanpa error.

- [ ] **Step 3: Siapkan tooling screenshot di folder temp**

Di folder temp, install Playwright + pixelmatch + pngjs (`npm init -y; npm i playwright pixelmatch pngjs`), tulis `shots.mjs` dan `diff.mjs` sesuai Interfaces. Jalankan `npx vite preview --port 4173 --strictPort` (setelah `npm run build`) sebagai server target `http://localhost:4173`.

- [ ] **Step 4: Ambil screenshot baseline**

Run: `node shots.mjs before`
Expected: 17 file PNG di `before/` (12 viewport + 5 state). Ulangi capture sekali ke folder sementara dan diff terhadap `before/` untuk memastikan hasil deterministik (0 beda). Bila ada beda karena animasi/waktu, tunggu `document.fonts.ready` + jeda stabil dan emulasi reduced motion.

- [ ] **Step 5: Commit** (bila `.gitignore` dibuat/diubah)

```powershell
git add .gitignore
git commit -m "chore: ignore node_modules and dist"
```

---

### Task 1: Fondasi Tailwind (setup, token, base, helper, App)

**Files:**
- Create: `src/styles/tailwind.css`, `src/lib/ui.ts`
- Modify: `package.json`, `package-lock.json`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`

**Interfaces:**
- Consumes: tidak ada.
- Produces (diekspor dari `src/lib/ui.ts`):
  ```ts
  export type ButtonVariant = 'primary' | 'ghost' | 'lime' | 'outline-light'
  export type ButtonSize = 'md' | 'sm'
  export function buttonClass(options?: { variant?: ButtonVariant; size?: ButtonSize }): string
  export type IconTone = 'cobalt' | 'lime' | 'ink'
  export function iconTileClass(tone: IconTone): string
  export const container: string
  export const section: string
  export const tagClass: string
  export const sectionHead: string
  export const sectionHeadDark: string
  export const sectionHeadTitle: string
  export const sectionHeadLead: string
  export const sectionHeadLeadDark: string
  export const sectionKicker: string
  export const sectionKickerDark: string
  ```
  Semua nilai adalah class string literal (boleh memakai `max-[Npx]:`/`motion-reduce:` dll.), tanpa konkatenasi fragmen class dari input.
- Token `@theme` (nama final, dipakai semua task berikutnya):
  - Warna: `paper`, `paper-deep`, `surface`, `ink`, `ink-soft`, `ink-mute`, `line`, `line-strong`, `cobalt`, `cobalt-deep`, `cobalt-soft`, `lime`, `lime-soft`, `on-dark`, `on-dark-soft`, `on-cobalt-soft`, `sky`, `peach`, `lavender`.
  - Font: `display`, `body`, `mono`. Radius: `sm` 12px, `md` 20px, `lg` 28px, `xl` 40px, `pill` 999px, `circle` 50%. Shadow: `elev-1`, `elev-2`, `elev-3`. Ease: `snap`. Spacing: `gutter`, `section`. Container: `site` 1200px. Text: `h2`, `h3`. Animate: `preview-in`, `modal-in`, `backdrop-in`, `menu-in`, `orbit-turn`.

- [ ] **Step 1: Install dependency & plugin Vite**

Run: `npm i -D tailwindcss @tailwindcss/vite`
Di `vite.config.ts`: impor `tailwindcss from '@tailwindcss/vite'`, tambahkan `tailwindcss()` di `plugins` bersama `react()`.

- [ ] **Step 2: Tulis `src/styles/tailwind.css`**

Struktur:
```css
@import "tailwindcss";
@import "./base.css" layer(components); /* legacy sementara; dihapus di Task 10 */

@theme { /* seluruh token dari Interfaces, nilai disalin persis dari base.css lama */ }

/* 7 @keyframes disalin persis dari CSS lama, di luar @theme */

@layer base {
  /* html smooth scroll + scroll-padding-top 96px; body min-h 100dvh, bg paper, text ink,
     font body, 1rem/1.65, antialiased, overflow-x clip; body:has(dialog[open]) overflow hidden;
     h1-h4 font display 700 leading 1.05 tracking -0.03em text-wrap balance; p text-wrap pretty;
     ::selection lime/ink; :focus-visible outline 3px cobalt offset 3px; [hidden] display none !important;
     button cursor pointer (kompensasi preflight v4);
     @media (prefers-reduced-motion: reduce) kill switch global seperti base.css lama */
}
```
Catatan: jangan memakai nama `--ease-out` di `@theme` (bentrok dengan default Tailwind); pakai `--ease-snap`.

- [ ] **Step 3: Tulis `src/lib/ui.ts`**

Implementasikan seluruh ekspor di Interfaces. Nilai mengikuti aturan lama:
- `container`: `mx-auto w-full max-w-[calc(1200px+2*var(--spacing-gutter))] px-gutter`.
- `section`: `relative py-section max-[600px]:py-[72px]`.
- `buttonClass`: base `.btn` (inline-flex center gap 9px, min-h 48px, px 22px, border 1.5px transparan, rounded-pill, font-body 0.9375rem bold, leading 1.1, nowrap, transisi persis: transform 0.2s var(--ease-snap), warna/border/shadow 0.2s ease; hover -translate-y-0.5, active translate-y-0, `[&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-snap`) + varian (`primary`, `ghost`, `lime`, `outline-light` dengan warna dan hover persis CSS lama) + ukuran `sm` (min-h 44px, px 17px, text 0.875rem).
- `iconTileClass`: 44×44 inline-flex center rounded-sm shrink-0 + warna per tone (`cobalt`: bg cobalt-soft/teks cobalt; `lime`: bg lime/teks ink; `ink`: bg ink/teks lime).
- `tagClass`: inline-flex items-center min-h-7 px-[11px] py-1 border border-[rgba(14,31,26,0.09)] rounded-pill bg-[#eef1ea] text-ink-soft font-body text-xs font-semibold leading-[1.2] whitespace-nowrap.
- Section head: grid 2 kolom `minmax(0,1.08fr) minmax(0,0.92fr)`, gap 24px 64px, items-end, mb clamp(36px,5vw,56px); `max-[900px]:` 1 kolom, gap 18px, items-start. Title `text-h2 leading-[1.04] tracking-[-0.035em]`. Lead max-w 47ch, justify-self-end, text 1.0625rem, leading 1.72, text-ink-soft; `max-[900px]:` justify-self-start, max-w 56ch, text-base. `sectionHeadLeadDark`: text-on-dark-soft. Kicker: inline-block text-cobalt font-mono text-[0.7rem] font-semibold leading-[1.4] tracking-[0.08em] uppercase; dark: text-lime. (Aturan adjacency `.section-kicker + .section-head__title` margin-top 14px ditangani di call site dengan `mt-[14px]`.)

- [ ] **Step 4: Migrasi `App.tsx` & `main.tsx`**

- `main.tsx`: tambah `import './styles/tailwind.css'` (tetap impor `./styles/base.css` sampai Task 10, atau cukup lewat `@import` di tailwind.css — pilih salah satu, jangan dobel).
- `App.tsx`: `.skip-link` -> utility yang ekuivalen (`fixed top-3 left-3 z-[1000] px-[18px] py-3 rounded-sm bg-ink text-white font-semibold text-[0.9375rem] -translate-y-[160%] transition-transform duration-200 ease-snap focus:translate-y-0 focus:outline-lime`); `site-main` -> `focus:outline-none` (pertahankan `tabIndex={-1}`).

- [ ] **Step 5: Build, lint, screenshot diff**

Run: `npm run build`, `npm run lint`, lalu capture `after` + `diff.mjs before after`.
Expected: build/lint bersih; diff 0 piksel untuk 17 screenshot; CSS hasil build memuat `--color-paper` dan utility `bg-paper`/`px-gutter`.

- [ ] **Step 6: Commit**

```powershell
git add package.json package-lock.json vite.config.ts src/main.tsx src/App.tsx src/styles/tailwind.css src/lib/ui.ts
git commit -m "build: add tailwind v4 foundation with design tokens and shared helpers"
```

---

### Task 2: Migrasi Footer

**Files:**
- Modify: `src/components/Footer.tsx`
- Delete: `src/styles/footer.css`

**Interfaces:**
- Consumes: `container`, `buttonClass` (bila relevan), token `@theme` dari Task 1.
- Produces: tidak ada.

- [ ] **Step 1: Baca `footer.css` + `Footer.tsx`** dan daftar semua class yang dipakai (`site-footer*`, `container`, `brand__mark`?).
- [ ] **Step 2: Ganti JSX** ke utility Tailwind (termasuk `max-[900px]:`, `max-[600px]:`, `hover:`, `group-hover:` bila ada; `BrandMark className` diganti utility string; hapus import `footer.css`).
- [ ] **Step 3: Hapus `src/styles/footer.css`**.
- [ ] **Step 4: Verifikasi** — `npm run build`, `npm run lint`, `shots.mjs after` + `diff.mjs before after` (0 beda), cek manual link nav + tombol "Ke atas" di 1440 & 390.
- [ ] **Step 5: Commit** — `git add -A && git commit -m "refactor(footer): migrate styles to tailwind utilities"`.

---

### Task 3: Migrasi Header

**Files:**
- Modify: `src/components/Header.tsx`
- Delete: `src/styles/header.css`

**Interfaces:**
- Consumes: `container`, `buttonClass` (varian primary/ghost/lime/outline-light, ukuran sm), token `@theme`.
- Produces: tidak ada.

- [ ] **Step 1: Baca `header.css` + `Header.tsx`.** Catat: state `is-scrolled`, `is-open`, `is-active`, mobile menu + `@keyframes menu-in`, `backdrop-filter: blur(18px) saturate(1.3)`, breakpoint 900/600/350, `BrandMark className="brand__mark"`.
- [ ] **Step 2: Ganti JSX.** State flags -> atribut `data-*` + varian `data-*:`/`group-data-*:` atau string kondisional literal; link aktif -> `aria-current` + `aria-[current=page]:` bila atributnya sudah ada (tambahkan `aria-current` hanya bila belum ada dan tidak mengubah perilaku); menu -> `animate-menu-in`; hapus import `header.css`.
- [ ] **Step 3: Hapus `src/styles/header.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0 (termasuk `menu-390.png`); cek manual: scroll memunculkan state scrolled, klik nav menggulir + active, toggle menu buka/tutup + Escape, fokus keyboard pada link/tombol terlihat, link CV mengarah ke `/CV-Aryo_Putranto_Pramudityas.pdf`.
- [ ] **Step 5: Commit** — `git commit -am "refactor(header): migrate styles to tailwind utilities"`.

---

### Task 4: Migrasi Hero

**Files:**
- Modify: `src/components/Hero.tsx`
- Delete: `src/styles/hero.css`

**Interfaces:**
- Consumes: `container`, `section` (bila dipakai), `buttonClass` (primary, ghost), token `@theme`, keyframes `rise-in`/`soft-in`.
- Produces: tidak ada.

- [ ] **Step 1: Baca `hero.css` + `Hero.tsx`.** Catat: `.hero__bg` (grid + radial mask), 5 kombinasi animasi `rise-in` + 1 `soft-in` (durasi/delay persis), `tool-rail` dengan `:not(:last-child)::after`, breakpoint 960/600/380.
- [ ] **Step 2: Ganti JSX.** Animasi `rise-in` memakai arbitrary `animate-[rise-in_0.7s_var(--ease-snap)_0.04s_both]` dst.; `tool-rail` item pakai `not-last:after:` atau `[&:not(:last-child)]:after:`; `.hero__bg` pakai arbitrary background/mask; hapus import `hero.css`.
- [ ] **Step 3: Hapus `src/styles/hero.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0; cek manual animasi masuk saat reload (tanpa reduced motion) dan tidak ada overflow horizontal di 355/365/375.
- [ ] **Step 5: Commit** — `git commit -am "refactor(hero): migrate styles to tailwind utilities"`.

---

### Task 5: Migrasi About

**Files:**
- Modify: `src/components/About.tsx`
- Delete: `src/styles/about.css`

**Interfaces:**
- Consumes: `container`, `section`, `sectionHead*`, `sectionKicker*`, `tagClass`, `iconTileClass` (peta tone dari `groupTones`), `buttonClass`/link style, keyframes `orbit-turn` -> `animate-orbit-turn`.
- Produces: peta lookup literal untuk tone icon (mis. `const groupToneClasses: Record<..., string>`) bila `groupTones` dipakai dinamis.

- [ ] **Step 1: Baca `about.css` + `About.tsx`.** Catat: `profile-card__portrait::before` orbit (`orbit-turn` 46s linear infinite), badge, fakta, skills-board, skill-row + `.skill-row .icon-tile` override, breakpoint 980/600/380, class dinamis `icon-tile--${groupTones[group.id]}`.
- [ ] **Step 2: Ganti JSX.** Ganti `icon-tile--${...}` dengan `iconTileClass(groupTones[group.id])` (tone map harus bertipe `IconTone`); hapus import `about.css`.
- [ ] **Step 3: Hapus `src/styles/about.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0; cek visual orbit berputar (tanpa reduced motion) dan berhenti dengan reduced motion.
- [ ] **Step 5: Commit** — `git commit -am "refactor(about): migrate styles to tailwind utilities"`.

---

### Task 6: Migrasi Experience

**Files:**
- Modify: `src/components/Experience.tsx`
- Delete: `src/styles/experience.css`

**Interfaces:**
- Consumes: `container`, `section`, `sectionHead`, `sectionHeadDark`, `sectionHeadTitle`, `sectionHeadLead`, `sectionHeadLeadDark`, `sectionKicker`, `sectionKickerDark`, `tagClass`, `buttonClass`, token `@theme`.
- Produces: tidak ada.

- [ ] **Step 1: Baca `experience.css` + `Experience.tsx`.** Catat: section gelap, `xp-card--work`/`--edu` override, bullet `li::before`, `xp-highlight`, `xp-edu__spark` (SparkMark className), `certs`/`cert-card` hover lift, breakpoint 1020/820/700/580/370.
- [ ] **Step 2: Ganti JSX.** Judul setelah kicker diberi `mt-[14px]`; `section-kicker + section-head__title` digantikan itu; bullet list pakai `before:`; hapus import `experience.css`.
- [ ] **Step 3: Hapus `src/styles/experience.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0; cek hover kartu sertifikasi dan kontras tetap.
- [ ] **Step 5: Commit** — `git commit -am "refactor(experience): migrate styles to tailwind utilities"`.

---

### Task 7: Migrasi Contact

**Files:**
- Modify: `src/components/Contact.tsx`
- Delete: `src/styles/contact.css`

**Interfaces:**
- Consumes: `container`, `section`, `buttonClass` (lime, outline-light), `iconTileClass`, `tagClass`, token `@theme`.
- Produces: tidak ada.

- [ ] **Step 1: Baca `contact.css` + `Contact.tsx`.** Catat: panel kobalt, `contact__spark`, kartu kontak, baris kontak + tone icon (`--cobalt`, `--lime`, `--ink`), `.icon-btn` + `.is-copied`, `.copy-toast` + `.is-visible` + `.is-error`, breakpoint 1020/600/370, `textarea.style.*` (jangan diubah), timer toast (jangan diubah).
- [ ] **Step 2: Ganti JSX.** State copy -> `data-copied`/`data-visible`/`data-error` + varian `data-*:` atau string kondisional literal; pastikan `icon-btn:focus-visible` outline tetap; hapus import `contact.css`.
- [ ] **Step 3: Hapus `src/styles/contact.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0; cek manual: klik copy email/phone/GitHub (izinkan clipboard di browser headless), toast muncul lalu hilang, simulasi clipboard gagal -> ikon error; link mailto/WA/GitHub benar; 370/600/1020 tidak overflow.
- [ ] **Step 5: Commit** — `git commit -am "refactor(contact): migrate styles to tailwind utilities"`.

---

### Task 8: Migrasi Projects + Modal + ProjectArt className

**Files:**
- Modify: `src/components/Projects.tsx`, `src/components/ProjectModal.tsx`, `src/components/ProjectArt.tsx`
- Delete: `src/styles/projects.css`

**Interfaces:**
- Consumes: `container`, `section`, `sectionHead*`, `tagClass`, `buttonClass`, token `@theme`, keyframes `modal-in`/`backdrop-in`, animasi `rise-in` dengan delay `var(--stagger)`.
- Produces: tidak ada.

- [ ] **Step 1: Baca `projects.css` + `Projects.tsx` + `ProjectModal.tsx` + bagian `svgProps` di `ProjectArt.tsx`.** Catat: `.projects::before`, grid 2×2, kartu + hover lift, `:has(.project-card__trigger:focus-visible)`, `project-card__trigger::after` overlay, `--tint` & `--stagger` inline vars, modal `<dialog>` + `[open]` + `::backdrop` + `modal-in`/`backdrop-in`, `project-art` hover scale, breakpoint 900/780/600.
- [ ] **Step 2: Ganti JSX.** `--tint`/`--stagger` tetap via `style` dan dikonsumsi `bg-[var(--tint)]` / arbitrary animation dengan `var(--stagger)`; kartu pakai `group` + `group-hover:`/`group-focus-visible:`; fokus kartu pakai `has-[...]` atau `has-[:focus-visible]:`; dialog pakai `open:` dan `backdrop:`; `svgProps.className` di `ProjectArt.tsx` -> utility `block h-auto w-full`; hapus import `projects.css`.
- [ ] **Step 3: Hapus `src/styles/projects.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0 (termasuk `modal-1440.png`); cek manual: klik kartu buka modal, Esc/tombol/klik backdrop menutup, fokus kembali ke pemicu, Tab ke kartu menampilkan outline 3px, hover art scale, `body:has(dialog[open])` mengunci scroll.
- [ ] **Step 5: Commit** — `git commit -am "refactor(projects): migrate card, modal, and art styles to tailwind utilities"`.

---

### Task 9: Migrasi Workbench + Previews + QrPattern

**Files:**
- Modify: `src/components/Workbench.tsx`, `src/components/WorkbenchPreviews.tsx`
- Delete: `src/styles/workbench.css`

**Interfaces:**
- Consumes: token `@theme`, `animate-preview-in`, `animate-*` lain, helper yang sudah ada.
- Produces: peta lookup literal untuk tone phone (`jagadosis`, `examseal`, `attendio`) dan 3 dot stack (`wb-stack__dot--1..3`).

- [ ] **Step 1: Baca `workbench.css` (1.530 baris) + `Workbench.tsx` + `WorkbenchPreviews.tsx`.** Bagi pekerjaan internal per blok: (a) shell workbench (head, profile, counter, stage, orbit, spark, panel, stack, tabs), (b) mockup phone + preview JagaDosis, (c) preview ExamSeal + call site `QrPattern className="es__qr"`, (d) browser + preview Web Laundry, (e) preview Attendio, (f) media queries 961–1160, 1240, 600, 360.
- [ ] **Step 2: Ganti JSX per blok.** Class dinamis `phone--${tone}` dan `wb-stack__dot--${(index % 3) + 1}` -> peta lookup literal; tab `[aria-selected='true']` -> `aria-selected:`; panel `[hidden]` tetap atribut `hidden` (global `[hidden]` + `animate-preview-in`); `wb-tab` dst. pakai `focus-visible:`; hapus import `workbench.css`.
- [ ] **Step 3: Hapus `src/styles/workbench.css`**.
- [ ] **Step 4: Verifikasi** — build, lint, diff 0 (termasuk `tab2-1440.png`, `tab3-1440.png`); cek CSS hasil build memuat utility dari peta dinamis (mis. warna background phone per tone dan 3 dot); cek manual: klik tab, `ArrowLeft`/`ArrowRight`/`Home`/`End`, panel berganti, counter sesuai, fokus keyboard tab terlihat, 360/600/961–1160/1240 tanpa overflow.
- [ ] **Step 5: Commit** — `git commit -am "refactor(workbench): migrate workbench and previews to tailwind utilities"`.

---

### Task 10: Cleanup, DESIGN.md, verifikasi akhir

**Files:**
- Modify: `src/styles/tailwind.css`, `DESIGN.md`
- Delete: `src/styles/base.css`

**Interfaces:**
- Consumes: seluruh task sebelumnya.
- Produces: repo final tanpa CSS komponen.

- [ ] **Step 1: Hapus legacy base.css** — hapus baris `@import "./base.css" layer(components);` dari `tailwind.css`, hapus `src/styles/base.css`, pastikan `src/styles/` hanya berisi `tailwind.css`.
- [ ] **Step 2: Grep kebersihan** — tidak ada `import '.*\.css'` di komponen (hanya `main.tsx` -> `./styles/tailwind.css`), tidak ada file CSS lain di `src/`, tidak ada class lama (`hero__`, `wb-`, `pv `, `btn--`, `is-`) yang tersisa di TSX.
- [ ] **Step 3: Update `DESIGN.md`** — bagian 6 Peta File: jelaskan `src/styles/tailwind.css` (token `@theme`, keyframes, base layer), `src/lib/ui.ts` (helper class bersama), tidak ada CSS per komponen; perbarui referensi token lama (`--paper` dll. -> token `@theme` `--color-paper` dll.) di bagian 2 dan 4 agar tidak menyesatkan.
- [ ] **Step 4: Verifikasi akhir** — `npm run build`, `npm run lint`, `shots.mjs after` + `diff.mjs before after` (0 beda untuk 17 screenshot); click-through lengkap semua elemen interaktif (skip link, nav + scroll-spy, menu mobile, 3 tab workbench + keyboard, 4 kartu proyek + modal + Esc/backdrop/focus return, 3 tombol copy + toast, link mailto/WA/GitHub/CV, "Ke atas"), desktop 1440 & mobile 390, catat hasil per elemen, konsol tanpa error; jalankan reduced-motion check.
- [ ] **Step 5: Delivery Gate** — jalankan checklist antislop (Hard Gate, Purpose-Gate, Liveliness, Craftsmanship) dengan bukti; jangan delivers bila ada FAIL.
- [ ] **Step 6: Commit** — `git commit -am "docs: update design notes and remove legacy base css"`.
