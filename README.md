# Portofolio: Aryo Putranto Pramudityas

Website portofolio pribadi untuk **Aryo Putranto Pramudityas**, Web & Mobile Developer. Seluruh isi (profil, proyek, pengalaman, pendidikan, dan sertifikasi) mengacu pada CV terbaru dan disajikan dalam Bahasa Indonesia.

## Fitur

- **Workbench interaktif di hero**: tab yang dapat dioperasikan dengan keyboard (`←`, `→`, `Home`, `End`) untuk melihat pratinjau JagaDosis, ExamSeal, Attendio, dan Laundrix.
- **Empat studi kasus proyek**: kartu proyek dengan aset logo/tangkapan layar proyek dan dialog modal native (`<dialog>`) bergaya halaman detail: hero visual, ringkasan, Preview perangkat (carousel tiga layar JagaDosis, ExamSeal, dan Attendio), masalah/solusi, dan teknologi.
- **Tentang & keahlian**: profil singkat, pendidikan, dan kelompok keahlian Mobile, Web, serta Tools & visual.
- **Pengalaman & sertifikasi**: pengalaman kerja di BPK Jakarta, pendidikan S1 Sistem Informasi, dan empat sertifikasi.
- **Kontak**: kartu form pesan via `mailto:` (Nama, Email, Pesan) di atas kartu CTA berisi tombol email dan tautan GitHub.
- **Aksesibel & responsif**: navigasi keyboard, skip link, `aria-current` scroll-spy, fokus yang jelas, dan dukungan `prefers-reduced-motion`.
- **Tipografi pixel mandiri**: Press Start 2P untuk heading & label, Kongtext untuk navigasi, tombol, dan paragraf.

## Teknologi

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- CSS murni dengan design token (`src/styles/base.css`)
- [Lucide React](https://lucide.dev/) untuk ikon
- [Fontsource](https://fontsource.org/) (`@fontsource/press-start-2p`) dan [Kongtext](https://www.dafont.com/kongtext.font) oleh codeman38 (zone38.net, self-hosted dengan lisensi di `src/assets/fonts/kongtext-LICENSE.txt`) untuk font yang di-host sendiri

## Menjalankan proyek

```bash
npm install
npm run dev       # server pengembangan
npm run build     # type-check + build produksi ke dist/
npm run preview   # pratinjau hasil build
npm run lint      # ESLint
```

## Struktur

```text
public/
  favicon.svg
src/
  assets/                            # ilustrasi, ikon/logo & screenshot proyek (icon/, app/, laundrix.png), fonts
  components/                        # Header, Hero, QuickFacts, Projects, ProjectCover, ProjectModal, ...
  data/portfolio.ts                  # sumber konten terstruktur
  lib/ui.ts, lib/projectMedia.ts     # helper kelas bersama & peta aset proyek
  styles/tailwind.css                # token @theme, keyframes, base layer
  App.tsx
  main.tsx
DESIGN.md                            # arah visual, dial, token, dan alasan keputusan
index.html
```

## Catatan konten

Data proyek, pengalaman, dan sertifikasi bersumber dari CV Aryo Putranto Pramudityas. Ilustrasi antarmuka di hero merupakan mockup dekoratif; proyek memakai aset asli dari pemilik proyek: logo ExamSeal, JagaDosis, dan Attendio (`src/assets/icon/`), tangkapan layar login Laundrix (`src/assets/laundrix.png`), serta tiga tangkapan layar aplikasi JagaDosis, ExamSeal, dan Attendio (`src/assets/app/`) untuk carousel Preview. Alasan keputusan visual (palet, tipografi, tekstur, ikon, elevasi, radius) tercatat di `DESIGN.md`.
