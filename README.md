# Portofolio: Aryo Putranto Pramudityas

Website portofolio pribadi untuk **Aryo Putranto Pramudityas**, Web & Mobile Developer. Seluruh isi (profil, proyek, pengalaman, pendidikan, dan sertifikasi) mengacu pada CV terbaru dan disajikan dalam Bahasa Indonesia.

## Fitur

- **Workbench interaktif di hero**: tab yang dapat dioperasikan dengan keyboard (`←`, `→`, `Home`, `End`) untuk melihat pratinjau JagaDosis, ExamSeal, Attendio, dan Web Laundry.
- **Empat studi kasus proyek**: kartu proyek dengan ilustrasi SVG buatan sendiri dan dialog modal native (`<dialog>`) berisi ringkasan, fitur utama, dan teknologi.
- **Tentang & keahlian**: profil singkat, pendidikan, IPK, dan kelompok keahlian Mobile, Web, serta Tools & visual.
- **Pengalaman & sertifikasi**: pengalaman kerja di BPK Jakarta, pendidikan S1 Sistem Informasi, dan empat sertifikasi.
- **Kontak**: tautan email, WhatsApp, GitHub, salin-ke-clipboard dengan notifikasi, serta unduh CV PDF.
- **Aksesibel & responsif**: navigasi keyboard, skip link, `aria-current` scroll-spy, fokus yang jelas, dan dukungan `prefers-reduced-motion`.
- **Tipografi mandiri**: Bricolage Grotesque Variable, Plus Jakarta Sans Variable, dan JetBrains Mono Variable via Fontsource.

## Teknologi

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- CSS murni dengan design token (`src/styles/base.css`)
- [Lucide React](https://lucide.dev/) untuk ikon
- [Fontsource Variable](https://fontsource.org/) untuk font yang di-host sendiri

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
  CV-Aryo_Putranto_Pramudityas.pdf   # CV untuk diunduh
  favicon.svg
src/
  assets/aryo.png                    # foto profil (diekspor dari CV)
  components/                        # Header, Hero, Workbench, Projects, About, ...
  data/portfolio.ts                  # sumber konten terstruktur
  styles/                            # base token + CSS per bagian
  App.tsx
  main.tsx
DESIGN.md                            # arah visual, dial, token, dan alasan keputusan
index.html
```

## Catatan konten

Data proyek, pengalaman, dan sertifikasi bersumber dari `CV-Aryo_Putranto_Pramudityas.pdf`. Ilustrasi antarmuka di hero dan kartu proyek merupakan mockup dekoratif, bukan tangkapan layar aplikasi sebenarnya. Alasan keputusan visual (palet, tipografi, tekstur, ikon, elevasi, radius) tercatat di `DESIGN.md`.
