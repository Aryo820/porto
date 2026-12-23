import { ArrowRight, Award, Briefcase } from "lucide-react";
import portrait from "../assets/portrait.png";
import portraitLight from "../assets/light-mode.jpeg";
import { certifications } from "../data/portfolio";
import type { Theme } from "../lib/theme";
import { buttonClass, container, pixelLabel } from "../lib/ui";

const principles = [
  {
    index: "01",
    tag: "KEJELASAN",
    tone: "text-primary",
    title: "Alur yang mudah dipahami",
    body: "Struktur data dan antarmuka yang jelas, semantik, dan tidak membingungkan pengguna.",
  },
  {
    index: "02",
    tag: "KERAJINAN",
    tone: "text-secondary",
    title: "Dari antarmuka ke database",
    body: "Menggarap tampilan, logika, dan penyimpanan data agar bekerja sebagai satu sistem yang utuh.",
  },
  {
    index: "03",
    tag: "RASA INGIN TAHU",
    tone: "text-highlight",
    title: "Terus belajar lewat proyek",
    body: "Membangun aplikasi nyata, menerima masukan, dan memperbaiki produk sedikit demi sedikit.",
  },
] as const;

export function About({ theme }: { theme: Theme }) {
  return (
    <section id="tentang" aria-labelledby="about-title" className={`${container} py-2xl`}>
      <div className="items-center gap-2xl grid grid-cols-1 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-4">
          <div className="relative bg-surface p-sm border border-border rounded-md w-56 sm:w-64 h-64 sm:h-72">
            <span className="-top-0.5 -left-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-top-0.5 -right-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-bottom-0.5 -left-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-right-0.5 -bottom-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <img
              src={theme === "light" ? portraitLight : portrait}
              alt="Ilustrasi potret Aryo Putranto Pramudityas"
              width={864}
              height={1152}
              loading="lazy"
              decoding="async"
              className="border border-border rounded-sm w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col items-start gap-lg lg:col-span-8">
          <span className={pixelLabel}>TENTANG</span>
          <h2 id="about-title" className="font-display text-display-lg-mobile text-text lg:text-display-lg text-balance">
            Aryo Putranto Pramudityas
          </h2>
          <p className="font-title text-pixel-label text-primary">Web &amp; Mobile Developer</p>
          <p className="max-w-[36rem] font-body text-body-lg text-muted text-justify">
            Lulusan S1 Sistem Informasi yang memiliki minat dalam pengembangan aplikasi web dan mobile. Terbiasa mengimplementasikan fitur aplikasi, mengelola data, serta mengintegrasikan layanan untuk mendukung kebutuhan pengguna.
          </p>

          <dl className="bg-surface px-md border border-border rounded-md divide-y divide-border w-full">
            <div className="flex sm:flex-row flex-col sm:flex-wrap sm:justify-between sm:items-baseline gap-y-xs sm:gap-x-md py-sm">
              <dt className="font-title text-muted text-pixel-label">Pendidikan</dt>
              <dd className="font-body text-body-sm text-text">S1 Sistem Informasi</dd>
            </div>
            <div className="flex sm:flex-row flex-col sm:flex-wrap sm:justify-between sm:items-baseline gap-y-xs sm:gap-x-md py-sm">
              <dt className="font-title text-muted text-pixel-label">Kampus</dt>
              <dd className="font-body text-body-sm text-text">Universitas Bina Sarana Informatika</dd>
            </div>
            <div className="flex sm:flex-row flex-col sm:flex-wrap sm:justify-between sm:items-baseline gap-y-xs sm:gap-x-md py-sm">
              <dt className="font-title text-muted text-pixel-label">Periode</dt>
              <dd className="font-body text-body-sm text-text">2020 - 2024</dd>
            </div>
          </dl>

          <div className="flex flex-wrap max-[380px]:[&>a]:flex-1 items-center gap-md max-[380px]:w-full">
            <a className={buttonClass({ variant: "primary" })} href="#proyek">
              Lihat proyek
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className={buttonClass({ variant: "secondary" })} href="#kontak">
              Hubungi saya
            </a>
          </div>
        </div>
      </div>

      <div className="mt-2xl">
        <div className="flex flex-col gap-sm">
          <h3 className="font-title text-pixel-title text-primary">HOW I WORK</h3>
          <p className="max-w-[36rem] font-body text-body-lg text-muted text-pretty">Prinsip yang memandu cara saya merancang, membangun, dan merilis aplikasi.</p>
        </div>

        <div className="items-stretch gap-lg grid grid-cols-1 md:grid-cols-3 mt-xl">
          {principles.map((principle) => (
            <article key={principle.index} className="flex flex-col gap-md bg-surface-raised p-lg border border-border rounded-md h-full">
              <span className={`font-title text-pixel-label ${principle.tone}`}>
                {principle.index} / {principle.tag}
              </span>
              <h4 className="font-headline text-headline-md text-text">{principle.title}</h4>
              <p className="font-body text-body-md text-muted text-pretty">{principle.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="bg-surface mt-2xl p-lg sm:p-xl border border-border rounded-md">
        <div className="flex flex-col gap-xs">
          <span className={pixelLabel}>BACKGROUND</span>
          <h3 className="font-headline text-headline-lg text-text">Experience</h3>
        </div>

        <div className="mt-lg divide-y divide-border">
          <div className="items-baseline gap-sm grid grid-cols-1 md:grid-cols-12 py-md">
            <span className="inline-flex items-center gap-sm md:col-span-3 font-title text-pixel-label text-primary">
              <Briefcase size={15} aria-hidden="true" />
              Jakarta · 2023
            </span>
            <div className="flex flex-col gap-xs md:col-span-9">
              <h4 className="font-headline text-headline-md text-text">Analis Teknologi Pembelajaran — BPK</h4>
              <p className="font-title text-muted text-pixel-label">Badan Pemeriksa Keuangan</p>
              <p className="mt-xs font-body text-body-sm text-muted text-justify">
                Memproduksi 50+ konten foto dan video profesional untuk kebutuhan profil dan dokumentasi BPK. Mengedit footage di Divisi Teknologi Pembelajaran menggunakan Adobe Premiere Pro — pemotongan klip, transisi, color grading, dan
                sinkronisasi audio — serta berkolaborasi dengan tim menjaga standar dan identitas institusi.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2xl">
        <div className="flex flex-col gap-sm">
          <span className={pixelLabel}>CERTIFICATIONS</span>
          <h3 className="font-headline text-headline-lg text-text max-[379px]:text-headline-md text-balance">Tersertifikasi BNSP</h3>
          <p className="max-w-[36rem] font-body text-body-md text-muted text-pretty">Dari desain grafis, editing video, hingga pengembangan web dan mobile.</p>
        </div>

        <ol className="items-stretch gap-lg grid grid-cols-1 md:grid-cols-2 mt-xl">
          {certifications.map((certification) => (
            <li key={`${certification.year}-${certification.title}`} className="flex flex-col gap-sm bg-surface-raised p-lg border border-border rounded-md h-full">
              <div className="flex justify-between items-center gap-sm">
                <span className="inline-flex items-center bg-surface px-sm py-xs border border-border rounded-sm font-title text-pixel-label text-primary">{certification.year}</span>
                <Award size={18} className="text-muted" aria-hidden="true" />
              </div>
              <h4 className="mt-sm font-headline text-headline-md text-text">{certification.title}</h4>
              <p className="font-title text-pixel-label text-secondary">{certification.issuer}</p>
              <p className="font-body text-body-sm text-muted text-pretty">{certification.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
