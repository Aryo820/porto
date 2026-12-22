# Laporan Tindak Lanjut Audit 001

Tanggal: 2026-12-22
Mengacu ke: `anti-slop/audit-001-2026-12-21.md`
Keputusan pengguna: seluruh 8 temuan disetujui untuk diperbaiki.
Status akhir: 8 dari 8 temuan selesai, verifikasi teknis lulus, Delivery Gate lulus 50 dari 50 item.

## 1. Ringkasan per temuan

| # | Aturan | Perbaikan | Status |
|---|---|---|---|
| 1 | R-02 | Judul dan `og:title` di `index.html` memakai bentuk koma: "Aryo Putranto Pramudityas, Web & Mobile Developer". `README.md` ditulis ulang tanpa em dash. | PASS |
| 2 | R-09 | `.section-chip` dihapus dari `Projects.tsx`, `About.tsx`, dan `Contact.tsx`. Label Experience menjadi kicker mono datar `.section-kicker` tanpa pil, border, atau dot. CSS `.section-chip*` dihapus, jarak judul dirapikan. | PASS |
| 3 | R-08 | Badge panah kartu proyek, `ArrowUpRight` pada CTA hero "Ajak kerja sama", dan panah pada CTA modal "Diskusikan proyek serupa" dihapus beserta CSS `.project-card__arrow` dan `.icon-nudge`. | PASS |
| 4 | R-07 | Dot dan cincin dekoratif dihapus dari `.about`, `.profile-card`, `.contact__panel`, `.experience`, `.xp-card--work`, `.xp-card--edu`, dan `.site-footer`. Tekstur yang punya fungsi dipertahankan: grid hero, dot workbench, dot artwork proyek dan modal, orbit potret, serta orbit mockup. | PASS |
| 5 | R-04 | Dibuat `src/components/SparkMark.tsx` berisi jalur sinar empat titik milik situs. `Sparkles` Lucide dihapus dari `Experience.tsx`; `Experience.tsx`, `Contact.tsx`, dan `Workbench.tsx` kini memakai `SparkMark`. | PASS |
| 6 | R-12, R-13 | Dibuat tiga token elevasi netral `--shadow-elev-1`, `--shadow-elev-2`, `--shadow-elev-3`. Tombol, kartu pengalaman, badge, pil status, dan frame potret menjadi datar. Glow berwarna di mockup workbench dipangkas; tersisa ring status fungsional dan bayangan bingkai ilustrasi. | PASS |
| 7 | R-11 | Skala radius: `--radius-sm: 12px`, `--radius-md: 20px`, `--radius-lg: 28px`, `--radius-xl: 40px`, `--radius-pill: 999px`, `--radius-circle: 50%`. Seluruh radius UI nyata dimigrasikan ke token. Radius internal mockup workbench dan penanda wajik 2px dipertahankan sebagai pengecualian terdokumentasi. | PASS |
| 8 | R-31, R-37 | Dibuat `DESIGN.md` berisi Design Read, dial ENERGY 3 / RHYTHM 3 / MOTION 2, palet dan peran, tipografi, aturan tekstur, ikon, panah, elevasi, radius, kaca, tema terang, gerak, kejujuran konten, aksesibilitas, dan peta file. `README.md` merujuk `DESIGN.md`. | PASS |

## 2. Berkas yang berubah

- Baru: `DESIGN.md`, `src/components/SparkMark.tsx`, `anti-slop/audit-001-2026-12-21.md`, `anti-slop/audit-001-followup-2026-12-22.md`.
- Komponen: `src/components/Projects.tsx`, `Hero.tsx`, `ProjectModal.tsx`, `About.tsx`, `Experience.tsx`, `Contact.tsx`, `Workbench.tsx`.
- Gaya: `src/styles/base.css`, `about.css`, `projects.css`, `contact.css`, `experience.css`, `footer.css`, `header.css`, `hero.css`, `workbench.css`.
- Dokumen dan markup: `index.html`, `README.md`.
- Tidak diubah: `src/data/portfolio.ts`, aset foto, dan file PDF CV.

## 3. Token visual final

### Elevasi

| Token | Nilai | Pemakaian |
|---|---|---|
| `--shadow-elev-1` | `0 1px 2px rgba(14, 31, 26, 0.04), 0 6px 16px rgba(14, 31, 26, 0.06)` | Header atas, kartu proyek, papan keahlian, kartu profil, panel kontak, kartu kontak |
| `--shadow-elev-2` | `0 4px 10px rgba(14, 31, 26, 0.06), 0 16px 36px rgba(14, 31, 26, 0.1)` | Header saat scroll atau menu, menu mobile, hover kartu proyek, copy toast, workbench hero |
| `--shadow-elev-3` | `0 24px 64px rgba(4, 12, 30, 0.34)` | Dialog modal studi kasus |

Tombol `.btn--primary` dan `.btn--lime` ber-shadow `none`. Kartu `.xp-card` ber-shadow `none`. `.project-card__art` dan artwork modal tidak memakai drop-shadow. Di dalam `.workbench`, bayangan tersisa hanya ring avatar `.wb-profile__photo`, kartu `.wb-stack`, `.phone`, dan `.browser`.

### Radius

| Token | Nilai | Contoh penerapan |
|---|---|---|
| `--radius-sm` | `12px` | Icon tile, icon button, badge, link menu mobile, skip link, tile keahlian |
| `--radius-md` | `20px` | Highlight pengalaman, kartu sertifikasi, footer keahlian, menu mobile, kartu kontak mobile, toast mobile |
| `--radius-lg` | `28px` | Kartu proyek, kartu profil, papan keahlian, kartu pengalaman, modal, workbench, panel kontak mobile, footer mobile |
| `--radius-xl` | `40px` | Panel kontak desktop, lengkung atas footer desktop |
| `--radius-pill` | `999px` | Tombol, tag, indeks proyek, tahun sertifikasi, periode, pil status, tautan navigasi, toast, count |
| `--radius-circle` | `50%` | Avatar, tombol tutup, tombol menu, ikon bulat, dot |

Pengecualian: isi mockup workbench memakai radius ilustrasi bebas, dan bullet wajik berotasi memakai 2px.

## 4. Verifikasi

### Perintah proyek

- `npm run lint`: bersih tanpa error dan tanpa warning.
- `npm run build`: sukses, 2257 modul, CSS 72.99 kB (gzip 17.38 kB), JS 300.76 kB (gzip 88.99 kB).
- `npm run preview -- --host 127.0.0.1 --port 4173`: halaman utama merespons 200.

### QA Playwright

- `qa.mjs` (viewport 1440, 1024, 768, 375): `scrollWidth` sama dengan `clientWidth` di keempat viewport, daftar elemen meluber kosong, tidak ada error konsol, ketiga font kustom termuat.
- `qa2.mjs` (regresi fungsional): 41 dari 41 PASS. Mencakup tab workbench dengan keyboard dan klik, modal buka, Escape, klik backdrop, Enter, fokus kembali, scroll lock, CTA modal menutup dialog dan menuju `#kontak`, salin email, telepon, dan GitHub ke clipboard, toast muncul dan hilang, tautan `mailto`, WhatsApp, GitHub, CV PDF merespons 200 `application/pdf`, menu mobile buka, Escape, klik luar, navigasi, modal mobile di dalam viewport, lebar 320px tanpa overflow, dan `prefers-reduced-motion` (durasi animasi 0.000001 detik, scroll auto).
- `qa3.mjs` (audit khusus): 34 dari 34 PASS.
  - Em dash: tidak ada di `document.title`, meta description, maupun teks DOM.
  - Section chip: 0 elemen `.section-chip`; hanya 1 `.section-kicker` di Experience, border 0px, latar transparan, pseudo-element none.
  - Panah: `ArrowUpRight` hanya pada tautan eksternal GitHub (ikon di kartu kontak desktop dan tautan GitHub di menu mobile), 0 di kartu proyek, CTA hero, dan CTA modal; `ArrowDown` ada 2 (Lihat proyek, Jejak belajar); `ArrowUp` ada 1 (Ke atas).
  - Pseudo-element: `.about`, `.profile-card`, `.contact__panel`, `.experience`, `.xp-card--work`, `.xp-card--edu`, `.site-footer` semuanya `::before` dan `::after` content none. Grid hero, dot workbench, dan orbit potret tetap ada.
  - SparkMark: 0 ikon Lucide sparkles; `svg.xp-edu__spark`, `svg.contact__spark`, `svg.wb-spark` memakai viewBox `0 0 24 24`, ukuran terukur 24px, 42.7px, dan 31px.
  - Elevasi: permukaan diam terukur sama dengan nilai `--shadow-elev-1`, workbench dan header ter-scroll serta kartu ter-hover sama dengan `--shadow-elev-2`, modal terbuka sama dengan `--shadow-elev-3`, toast sama dengan `--shadow-elev-2`, tombol dan kartu pengalaman `none`, brand mark tanpa filter.
  - Radius: 26 elemen UI nyata terukur sesuai token (pill, 12px, 20px, 28px, 40px, 50%), termasuk override mobile: panel kontak 28px, kartu kontak 20px, footer 28px.
  - Kaca: pemindaian seluruh elemen DOM menemukan tepat 1 permukaan dengan `backdrop-filter`, yaitu `.site-header__shell` dengan `blur(18px) saturate(1.3)`. Modal tidak memakai backdrop-filter pada elemennya.
  - Kontras: pengukuran computed style pada 48 elemen teks (judul, paragraf, label mono, tag, isi kartu gelap, kartu lime, panel kobalt, footer) menghasilkan rasio terendah 5.37:1, di atas ambang AA 4.5:1 untuk teks normal dan 3:1 untuk teks besar.
  - Keyboard: Tab pertama memunculkan skip link dengan outline 3px pada posisi (12, 12); Enter memindahkan fokus ke `#konten`; klik navigasi mengubah `aria-current` dan menggulir ke section.
- Pemindaian em dash U+2014 pada `index.html`, `README.md`, `DESIGN.md`, `anti-slop/*.md`, dan seluruh `src/**` (`.ts`, `.tsx`, `.css`): tidak ada temuan.

## 5. Delivery Gate (antislop)

### Block 1: Hard Gate (semua jawaban harus tidak)

1. R-02 PASS: pemindaian U+2014 pada `index.html`, `README.md`, `DESIGN.md`, laporan, dan `src` bersih; QA DOM juga tidak menemukan em dash di judul maupun isi.
2. R-03 PASS: QA 1440, 1024, 768, 375, dan 320px tidak menemukan overflow horizontal; elemen meluber kosong; modal mobile 355x792 berada di dalam viewport 375x812.
3. R-17 PASS: angka yang tampil hanya 4 proyek, IPK 3.73, 50+ konten BPK, 3 bidang keahlian, tahun 2019, 2023, 2025, 2026, dan periode kerja 2023, semuanya dari `portfolio.ts` hasil ekstraksi CV; tidak ada skor atau persentase karangan.
4. R-18 PASS: tidak ada komponen atau teks testimoni di seluruh `src`; daftar section hanya beranda, proyek, tentang, pengalaman, kontak.
5. R-23 PASS: foto profil memakai aset Aryo yang sudah ada, logo memakai `BrandMark` yang sudah ada, ilustrasi mockup dibangun dari data proyek CV dan diberi teks `sr-only`; tidak ada aset avatar AI atau logo fiktif.
6. R-24 PASS: kelima tautan navigasi (`#beranda`, `#proyek`, `#tentang`, `#pengalaman`, `#kontak`) menuju section yang ada; QA klik navigasi dan menu mobile berhasil menggulir ke tujuan.
7. R-25 PASS: 48 elemen teks diukur dari computed style, rasio terendah 5.37:1; pasangan token kunci 6.65 sampai 13.78; tidak ada teks di atas gradien.
8. R-26 PASS: QA 41 pengujian fungsional lulus; seluruh tombol dan tautan bekerja: tab workbench, modal, salin clipboard, toast, tautan kontak, unduh CV, menu mobile, skip link.
9. R-27 PASS: situs statis tanpa pengambilan data async sehingga tidak butuh loading atau empty state; kegagalan salin clipboard memiliki umpan balik error "Gagal menyalin otomatis. Silakan salin secara manual." di `Contact.tsx`.
10. R-28 PASS: tidak ada section FAQ di situs, jadi tidak ada pertanyaan generik.
11. R-32 PASS: skip link Tab pertama terlihat dan memindahkan fokus ke `#konten`; tab workbench memakai roving tabindex `0,-1,-1,-1` dengan ArrowLeft, ArrowRight, Home, End; modal native menangkap fokus dan mengembalikannya; Escape menutup modal dan menu mobile; outline fokus 3px.
12. R-33 PASS: seluruh perubahan dilakukan di file sumber (`src`, `index.html`, dokumen); tidak ada skrip eksternal yang menambal DOM atau CSS saat runtime.
13. R-34 PASS: tidak ada toggle tema; situs memakai satu tema terang dengan blok gelap sebagai komposisi, dan seluruh viewport yang diuji tampil konsisten tanpa error.
14. R-35 PASS: build sukses, preview berjalan, dan seluruh kontrol diklik lewat Playwright (qa2 41 dari 41, qa3 34 dari 34) tanpa error konsol atau page error.
15. R-36 PASS: tidak ada klaim keamanan, kepatuhan, performa, atau pelanggan; satu-satunya klaim teknis adalah "Dibangun dengan React, TypeScript & Vite" yang sesuai isi proyek.
16. R-37 PASS: `DESIGN.md` mendeklarasikan Design Read dan dial ENERGY 3 / RHYTHM 3 / MOTION 2; hasil bukan draft tanpa arah.
17. R-38 PASS: seluruh salinan, proyek, angka, dan sertifikasi berasal dari CV; ilustrasi workbench dan kartu proyek adalah mockup dekoratif berlabel `sr-only`, bukan konten rekaan yang menyamar sebagai nyata.

### Block 2: Purpose-Gate (teknik boleh, alasan wajib tertulis)

18. R-01 PASS: tidak ada gradien atau glow dekoratif default; gradien hanya garis bingkai potret dan isian artwork; bayangan tersisa hanya ring fungsional status (4px), ring avatar hero, dan ring avatar mockup; alasan tertulis di `DESIGN.md` bagian Elevasi dan Gerak.
19. R-04 PASS: ikon Lucide hanya untuk fungsi literal (mail, telepon, salin, centang, unduh, menu, tutup, navigasi, dan ikon mockup); motif sinar memakai `SparkMark`; tidak ada `lucide-sparkles` di DOM; alasan tertulis di `DESIGN.md` bagian Ikon.
20. R-06 PASS: Bricolage Grotesque untuk display, Plus Jakarta Sans untuk body, JetBrains Mono hanya metadata kecil (10 sampai 12px); alasan karakter tiap peran tertulis di `DESIGN.md` bagian Tipografi.
21. R-07 PASS: hanya grid hero 68px, dot workbench, dot artwork proyek dan modal, orbit potret, dan orbit mockup yang tersisa; semuanya punya alasan tertulis di `DESIGN.md` bagian Tekstur.
22. R-08 PASS: panah hanya pada aksi yang arahnya jelas (Lihat proyek, Jejak belajar, Ke atas) dan tautan eksternal GitHub; kartu proyek, CTA hero, dan CTA modal tanpa panah; aturan tertulis di `DESIGN.md` bagian Panah.
23. R-09 PASS: tidak ada pil eyebrow di atas judul section; satu label konteks datar di Experience berbentuk teks mono tanpa border, latar, atau dot; pil tersisa hanya fungsional; aturan tertulis di `DESIGN.md` bagian Badge dan label.
24. R-10 PASS: pemindaian DOM menemukan tepat 1 `backdrop-filter`, yaitu `.site-header__shell`; modal memakai scrim blur di `::backdrop`, bukan kaca pada kartu; alasan tertulis di `DESIGN.md` bagian Glass.
25. R-12 PASS: tiga token elevasi netral; permukaan diam elev-1, overlay elev-2, modal elev-3; tombol dan kartu pengalaman datar; alasan dan tabel tertulis di `DESIGN.md` bagian Elevasi.
26. R-13 PASS: tidak ada glow berwarna pada tombol, logo, kartu, badge, atau border; tombol utama dan lime ber-shadow none, brand mark tanpa filter, glow mockup dihapus; aturan tertulis di `DESIGN.md` bagian Elevasi.
27. R-14 PASS: kartu fitur tidak identik: proyek 2x2 dengan artwork berbeda, Tentang terbagi kartu profil gelap dan papan keahlian putih, Pengalaman terbagi kartu kerja gelap dan kartu pendidikan lime lalu grid 4 sertifikasi, Kontak terbagi panel kobalt dan kartu putih; ritme dijelaskan di `DESIGN.md` bagian Identitas.
28. R-19 PASS: gerak dibatasi pada `rise-in` hero, `preview-in` tab, `modal-in`, `backdrop-in`, orbit potret, dan hover lift; `prefers-reduced-motion` mematikan semuanya (QA: durasi 0.000001 detik, scroll auto); selaras MOTION 2 dan tertulis di `DESIGN.md` bagian Gerak.
29. R-22 PASS: tidak ada ilustrasi Undraw, Storyset, atau blob 3D; artwork proyek dan mockup workbench dibangun khusus dari empat proyek CV, foto profil adalah foto asli.

### Block 3: Liveliness (semua jawaban harus ya)

30. PASS: dial eksplisit di `DESIGN.md` dan komentar kepala: ENERGY 3 / RHYTHM 3 / MOTION 2.
31. PASS: ENERGY 3 terlihat dari headline display besar dan blok kobalt; RHYTHM 3 terlihat dari urutan section yang berbeda-beda (hero 2 kolom, grid proyek 2x2, split Tentang, split plus grid sertifikasi, panel kontak, footer tinta); MOTION 2 sesuai daftar animasi terbatas.
32. PASS: setiap layar punya satu fokus: hero dengan headline dan workbench, Proyek dengan judul aksen dan kartu, Tentang dengan kartu profil gelap dan highlight judul, Pengalaman dengan kartu kerja dan kartu lime, Kontak dengan panel kobalt; terbukti di screenshot 1440 dan 375.
33. PASS: spasi memakai token section dan grid asimetris 1.08fr/0.92fr untuk memisahkan kelompok; pemindaian visual 1440, 1024, 768, 375 menunjukkan ritme konsisten tanpa ruang sisa yang menggantung.
34. PASS: satu aksen utama lime di atas netral kertas, tinta, dan kobalt; lime hanya untuk highlight, status, dan kartu pendidikan.
35. PASS: motif identitas sinar empat titik (`SparkMark` dan `BrandMark`) dan penanda wajik berulang di logo, kicker, bullet, workbench, kontak, dan kartu pendidikan.
36. PASS: Design Read dinyatakan di `DESIGN.md`: portofolio pribadi untuk perekrut dan calon kolaborator tim produk, gaya Workbench Editorial, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

### Block 4: Craftsmanship & Quality Locks (semua jawaban harus tidak)

37. C-1 PASS: tidak ada keputusan yang hanya beralasan "default AI"; alasan warna, font, grid, dot, kaca, elevasi, radius, dan gerak tertulis satu baris di `DESIGN.md`.
38. C-2 PASS: QA 41 pengujian fungsional lulus; tidak ada kontrol mati; tombol salin, toast, modal, tab, menu, tautan, dan unduh CV semuanya bereaksi.
39. C-3 PASS: setiap section melayani isi CV: proyek (4 proyek), tentang (profil dan keahlian), pengalaman (kerja, pendidikan, 4 sertifikasi), kontak (email, telepon, GitHub, CV); tidak ada section pengisi seperti pricing, testimoni, atau FAQ.
40. C-4 PASS: diuji pada 1440, 1024, 768, 375, 320px, keyboard penuh, reduced motion, dan error clipboard; tidak ada overflow, error konsol, atau fokus hilang.
41. C-5 PASS: seluruh fakta, angka, dan klaim berasal dari CV atau isi proyek; tidak ada testimoni, statistik, atau klaim rekaan.
42. R-05 PASS: bukan template Hero plus kartu seragam; ritme section bervariasi dan tidak ada logo bar, pricing, atau fake terminal; sesuai RHYTHM 3.
43. R-11 PASS: 26 elemen UI nyata diukur dan seluruhnya memakai token radius (pill, 12, 20, 28, 40, 50%); ada variasi bentuk, bukan semua pil; pengecualian mockup terdokumentasi.
44. R-15 PASS: CTA spesifik berbahasa Indonesia: "Lihat proyek", "Ajak kerja sama", "Lihat studi kasus", "Diskusikan proyek serupa", "Kirim email", "Unduh CV", "Jejak belajar", "Ke atas".
45. R-16 PASS: tidak ada kata pompa AI seperti seamless, revolusioner, atau cutting edge di seluruh sumber; salinan mengikuti bahasa CV.
46. R-20 PASS: identitas melekat pada isi Aryo: workbench interaktif berisi empat proyek nyata, tipografi Bricolage Grotesque, palet kertas, tinta, kobalt, lime, dan motif sinar; menukar logo tidak membuatnya generik.
47. R-21 PASS: tidak ada dark mode paksa; tema default terang sesuai arah kertas kerja dan blok gelap adalah komposisi, alasan tertulis di `DESIGN.md` bagian Tema.
48. R-29 PASS: palet dibatasi netral kertas dan tinta, kobalt sebagai aksi, dan lime sebagai satu aksen; semuanya terdokumentasi di tabel palet `DESIGN.md`.
49. R-30 PASS: bukan tiruan Linear, Vercel, Stripe, Notion, atau produk populer lain; arah Workbench Editorial dengan mockup produk spesifik adalah identitas sendiri.
50. R-31 PASS: setiap keputusan visual utama punya alasan satu baris di `DESIGN.md` (Design Read, palet, tipografi, tekstur, ikon, panah, label, elevasi, radius, kaca, gerak, tema, kejujuran, aksesibilitas).

**Hasil Delivery Gate: 50 dari 50 item PASS. Tidak ada FAIL.**

## 6. Catatan penutup

- Tidak ada commit karena folder ini bukan repositori git.
- Server preview sudah dihentikan setelah verifikasi.
- Silakan tinjau hasilnya; perbaikan lanjutan menunggu keputusan Anda.
