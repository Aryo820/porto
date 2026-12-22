import {
  Award,
  Briefcase,
  Clapperboard,
  GraduationCap,
} from 'lucide-react'
import { certifications } from '../data/portfolio'
import { SparkMark } from './SparkMark'
import {
  container,
  section,
  sectionHead,
  sectionHeadLeadDark,
  sectionHeadTitle,
  sectionKickerDark,
} from '../lib/ui'

const xpCardBase =
  'relative isolate flex flex-col overflow-hidden rounded-lg p-[clamp(24px,3vw,36px)]'
const xpTop =
  'mb-[clamp(22px,3vw,32px)] flex items-center gap-3 max-[580px]:gap-[10px]'
const xpIcon =
  'inline-flex size-[42px] shrink-0 items-center justify-center rounded-sm'
const xpLabel = 'text-[0.8125rem] leading-[1.2] font-bold tracking-[0.02em]'
const xpPeriod =
  'ml-auto inline-flex min-h-[30px] items-center rounded-pill px-3 py-1 font-mono text-[0.7rem] leading-none font-medium whitespace-nowrap max-[580px]:px-[10px] max-[580px]:text-[0.66rem]'
const bulletClass =
  "relative pl-5 text-[0.9375rem] leading-[1.68] text-[#c6d2cd] before:absolute before:top-[0.62em] before:left-0 before:size-[7px] before:rounded-[2px] before:bg-lime before:content-[''] before:[transform:rotate(45deg)]"

export function Experience() {
  return (
    <section
      id="pengalaman"
      className={`${section} overflow-clip bg-ink text-white`}
      aria-labelledby="experience-title"
    >
      <div className={`${container} relative z-[1]`}>
        <div className={sectionHead}>
          <div>
            <span className={sectionKickerDark}>
              Pengalaman &amp; sertifikasi
            </span>
            <h2 id="experience-title" className={`${sectionHeadTitle} mt-[14px]`}>
              Belajar terus,{' '}
              <span className="text-lime">lalu dipraktikkan.</span>
            </h2>
          </div>
          <p className={sectionHeadLeadDark}>
            Pengalaman kerja di BPK Jakarta dan perjalanan sertifikasi yang
            membentuk cara saya bekerja secara teknis, kreatif, dan
            kolaboratif.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,1.42fr)_minmax(0,0.78fr)] items-stretch gap-[clamp(18px,2.4vw,28px)] max-[1020px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] max-[820px]:grid-cols-1">
          <article
            className={`${xpCardBase} border border-white/[0.11] bg-[#142a23]`}
            aria-labelledby="xp-role"
          >
            <div className={xpTop}>
              <span
                className={`${xpIcon} bg-lime text-ink`}
                aria-hidden="true"
              >
                <Briefcase size={20} strokeWidth={2.2} />
              </span>
              <span className={`${xpLabel} text-white`}>Pengalaman kerja</span>
              <span
                className={`${xpPeriod} border border-white/[0.16] bg-white/[0.06] text-[#dbe5e0]`}
              >
                Jakarta · 2023
              </span>
            </div>

            <p className="font-mono text-[0.7rem] leading-[1.5] font-medium tracking-[0.055em] text-lime uppercase">
              Badan Pemeriksa Keuangan (BPK)
            </p>
            <h3
              id="xp-role"
              className="mt-[10px] max-w-[18ch] text-[clamp(1.9rem,3.1vw,2.7rem)] leading-[1.02] tracking-[-0.035em] text-white max-[820px]:max-w-[22ch]"
            >
              Analis Teknologi Pembelajaran
            </h3>

            <ul className="mt-[22px] flex flex-col gap-[13px]">
              <li className={bulletClass}>
                Memproduksi 50+ konten foto dan video profesional untuk
                kebutuhan profil dan dokumentasi Badan Pemeriksa Keuangan.
              </li>
              <li className={bulletClass}>
                Mengedit footage video pada Divisi Teknologi Pembelajaran
                menggunakan Adobe Premiere Pro, mencakup pemotongan klip,
                penambahan transisi, color grading, dan sinkronisasi audio.
              </li>
              <li className={bulletClass}>
                Berkolaborasi dengan tim untuk memastikan konten visual sesuai
                dengan standar dan identitas institusi.
              </li>
            </ul>

            <div className="mt-[clamp(24px,3vw,30px)] flex items-center gap-4 rounded-md bg-lime py-[15px] pr-4 pl-5 text-ink max-[580px]:flex-wrap max-[580px]:gap-x-[14px] max-[580px]:gap-y-[10px]">
              <span
                className="shrink-0 font-display text-[clamp(2.3rem,3.6vw,3.1rem)] leading-[0.86] font-bold tracking-[-0.045em]"
                aria-hidden="true"
              >
                50+
              </span>
              <div className="min-w-0 border-l border-[rgba(14,31,26,0.2)] pl-4 max-[370px]:pl-3">
                <p className="text-[0.875rem] leading-[1.35] font-extrabold text-ink">
                  <span className="sr-only">50+ </span>konten foto &amp; video
                  profesional
                </p>
                <p className="mt-[3px] text-[0.7813rem] leading-[1.4] font-medium text-[rgba(14,31,26,0.72)]">
                  Diproduksi untuk profil dan dokumentasi BPK.
                </p>
              </div>
              <span
                className="ml-auto inline-flex size-[42px] shrink-0 items-center justify-center rounded-circle bg-ink text-lime max-[580px]:size-[38px] max-[370px]:hidden"
                aria-hidden="true"
              >
                <Clapperboard size={20} strokeWidth={2.1} />
              </span>
            </div>
          </article>

          <article
            className={`${xpCardBase} bg-lime text-ink`}
            aria-labelledby="xp-edu"
          >
            <div className={xpTop}>
              <span
                className={`${xpIcon} bg-ink text-lime`}
                aria-hidden="true"
              >
                <GraduationCap size={20} strokeWidth={2.2} />
              </span>
              <span className={`${xpLabel} text-ink`}>Pendidikan</span>
              <span
                className={`${xpPeriod} border border-[rgba(14,31,26,0.18)] bg-white/[0.32] text-ink`}
              >
                2020 – 2024
              </span>
            </div>

            <div className="relative mt-auto max-[820px]:mt-2">
              <SparkMark className="mb-[14px] size-6 text-cobalt" />
              <p className="font-display text-[clamp(1.85rem,2.8vw,2.45rem)] leading-none font-bold tracking-[-0.035em]">
                S1 Sistem Informasi
              </p>
              <h3
                id="xp-edu"
                className="mt-[9px] max-w-[16ch] font-body text-[0.9688rem] leading-[1.4] font-bold tracking-[-0.005em] max-[820px]:max-w-[24ch]"
              >
                Universitas Bina Sarana Informatika
              </h3>
            </div>

            <div className="mt-[clamp(26px,3.4vw,38px)] flex items-end justify-between gap-3 border-t border-[rgba(14,31,26,0.18)] pt-4 max-[820px]:mt-6">
              <span className="pb-[9px] font-mono text-[0.72rem] leading-none font-semibold tracking-[0.08em] text-[rgba(14,31,26,0.68)] uppercase">
                IPK
              </span>
              <span className="font-display text-[clamp(3.4rem,5.4vw,4.4rem)] leading-[0.8] font-bold tracking-[-0.055em]">
                3.73
              </span>
            </div>

            <p className="mt-[22px] pb-[2px] text-[0.875rem] leading-[1.62] font-medium text-[rgba(14,31,26,0.78)] max-[820px]:max-w-[48ch]">
              Bekal utama untuk memahami kebutuhan pengguna, alur data, dan
              perancangan sistem.
            </p>
          </article>
        </div>

        <div className="mt-[clamp(44px,6vw,68px)] border-t border-white/[0.14] pt-[clamp(28px,3.5vw,38px)]">
          <div className="mb-6 flex items-end justify-between gap-x-12 gap-y-5 max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-3">
            <div>
              <p className="font-mono text-[0.7rem] leading-[1.4] font-medium tracking-[0.08em] text-lime uppercase">
                Sertifikasi
              </p>
              <h3 className="mt-[10px] max-w-[24ch] text-[clamp(1.45rem,2.3vw,1.95rem)] leading-[1.1] tracking-[-0.03em] text-white">
                Empat sertifikasi, satu arah yang terus berkembang.
              </h3>
            </div>
            <p className="max-w-[34ch] pb-[3px] text-[0.875rem] leading-[1.65] text-on-dark-soft max-[700px]:max-w-[46ch]">
              Dari desain grafis, editing video, hingga pengembangan web dan
              mobile.
            </p>
          </div>

          <ol className="grid grid-cols-4 gap-[14px] max-[1020px]:grid-cols-2 max-[580px]:grid-cols-1">
            {certifications.map((certification, index) => (
              <li
                className="relative flex min-h-[238px] flex-col rounded-md border border-white/[0.11] bg-white/[0.045] px-[18px] pt-5 pb-[22px] [transition:background-color_0.25s_ease,border-color_0.25s_ease,translate_0.25s_var(--ease-snap)] hover:-translate-y-[3px] hover:border-[rgba(216,243,106,0.34)] hover:bg-white/[0.075] max-[1020px]:min-h-0 max-[580px]:pt-[18px] max-[580px]:pb-5"
                key={`${certification.year}-${certification.title}`}
              >
                <div className="flex items-center justify-between gap-[10px]">
                  <span className="inline-flex min-h-7 items-center rounded-pill bg-lime px-[10px] py-1 font-mono text-[0.7rem] leading-none font-semibold tracking-[0.02em] text-ink">
                    {certification.year}
                  </span>
                  <span
                    className="inline-flex size-8 items-center justify-center rounded-circle border border-white/[0.14] text-lime"
                    aria-hidden="true"
                  >
                    <Award size={17} strokeWidth={2.1} />
                  </span>
                </div>
                <h4 className="mt-5 pr-3 text-[1.15rem] leading-[1.12] tracking-[-0.02em] text-white">
                  {certification.title}
                </h4>
                <p className="mt-[7px] text-[0.75rem] leading-[1.4] font-semibold text-[#d7e1dc]">
                  {certification.issuer}
                </p>
                <p className="mt-3 text-[0.8125rem] leading-[1.62] text-on-dark-soft">
                  {certification.summary}
                </p>
                <span
                  className="absolute right-4 bottom-[14px] font-mono text-[0.65rem] leading-none font-medium text-white/20"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
