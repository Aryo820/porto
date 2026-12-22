import {
  ArrowDown,
  Code2,
  GraduationCap,
  PenTool,
  Smartphone,
} from 'lucide-react'
import aryoPhoto from '../assets/aryo.png'
import { certifications, skillGroups } from '../data/portfolio'
import type { SkillGroupId } from '../data/portfolio'
import {
  container,
  iconTileClass,
  section,
  sectionHead,
  sectionHeadLead,
  sectionHeadTitle,
} from '../lib/ui'
import type { IconTone } from '../lib/ui'

const groupIcons: Record<SkillGroupId, typeof Smartphone> = {
  mobile: Smartphone,
  web: Code2,
  tools: PenTool,
}

const groupTones: Record<SkillGroupId, IconTone> = {
  mobile: 'cobalt',
  web: 'lime',
  tools: 'ink',
}

export function About() {
  return (
    <section
      id="tentang"
      className={`${section} overflow-clip bg-paper-deep`}
      aria-labelledby="about-title"
    >
      <div className={`${container} relative z-[1]`}>
        <div className={sectionHead}>
          <div>
            <h2 id="about-title" className={sectionHeadTitle}>
              Saya suka membuat hal rumit jadi{' '}
              <span className="px-[0.04em] bg-[linear-gradient(to_top,rgba(216,243,106,0.95)_0,rgba(216,243,106,0.95)_34%,transparent_34%)] [box-decoration-break:clone]">
                mudah dipakai.
              </span>
            </h2>
          </div>
          <p className={sectionHeadLead}>
            Bagi saya, aplikasi yang baik bukan yang paling banyak fiturnya,
            melainkan yang alurnya jelas dan benar-benar membantu penggunanya.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] items-stretch gap-[clamp(20px,2.6vw,30px)] max-[980px]:grid-cols-1">
          <article
            className="relative isolate flex flex-col overflow-hidden rounded-lg bg-ink p-[clamp(24px,3vw,34px)] text-white shadow-elev-1"
            aria-labelledby="profile-name"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-[9px] font-mono text-[0.7rem] leading-[1.2] font-medium tracking-[0.08em] text-on-dark-soft uppercase before:size-2 before:rounded-[2px] before:bg-lime before:content-[''] before:[transform:rotate(45deg)]">
                Profil singkat
              </span>
              <span className="inline-flex min-h-7 items-center rounded-pill border border-white/[0.16] bg-white/[0.07] px-[10px] py-1 font-mono text-[0.68rem] leading-[1.2] font-medium whitespace-nowrap text-white">
                S1 · 2024
              </span>
            </div>

            <div
              className="relative mx-auto mt-[26px] mb-[22px] grid size-[204px] place-items-center before:absolute before:inset-0 before:rounded-circle before:border before:border-dashed before:border-[rgba(216,243,106,0.42)] before:content-[''] before:animate-orbit-turn max-[380px]:size-[184px]"
              aria-hidden="true"
            >
              <div className="relative size-[172px] rounded-circle bg-[linear-gradient(150deg,#e7fb91_0%,#c9e84f_55%,#a6c72e_100%)] p-[5px] max-[380px]:size-[154px]">
                <img
                  className="size-full rounded-circle bg-[#f7f8f4] object-cover"
                  src={aryoPhoto}
                  alt=""
                  width={172}
                  height={172}
                  loading="lazy"
                />
              </div>
              <span className="absolute right-2 bottom-[14px] inline-flex size-[46px] items-center justify-center rounded-sm border-[3px] border-ink bg-lime text-ink [transform:rotate(-6deg)]">
                <Smartphone size={20} strokeWidth={2.2} />
              </span>
            </div>

            <div className="text-center">
              <h3
                id="profile-name"
                className="text-[clamp(1.65rem,2.2vw,2rem)] leading-[1.04] tracking-[-0.035em] text-white"
              >
                Aryo Putranto Pramudityas
              </h3>
              <p className="mt-2 text-[0.875rem] leading-[1.3] font-bold text-lime">
                Web &amp; Mobile Developer
              </p>
            </div>

            <p className="mx-auto mt-[18px] max-w-[46ch] text-center text-[0.9063rem] leading-[1.72] text-on-dark-soft max-[980px]:max-w-[58ch]">
              Lulusan S1 Sistem Informasi yang memiliki minat dalam
              pengembangan aplikasi web dan mobile. Terbiasa
              mengimplementasikan fitur aplikasi, mengelola data, serta
              mengintegrasikan layanan untuk mendukung kebutuhan pengguna.
            </p>

            <dl className="mt-[26px] border-t border-white/[0.14]">
              <div className="flex items-baseline justify-between gap-[18px] border-b border-white/[0.09] py-[11px] max-[600px]:gap-3">
                <dt className="shrink-0 text-[0.75rem] leading-[1.45] font-medium tracking-[0.02em] text-[#a7b8b2]">
                  Pendidikan
                </dt>
                <dd className="text-right text-[0.8438rem] leading-[1.45] font-semibold text-white max-[600px]:max-w-[62%]">
                  S1 Sistem Informasi
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-[18px] border-b border-white/[0.09] py-[11px] max-[600px]:gap-3">
                <dt className="shrink-0 text-[0.75rem] leading-[1.45] font-medium tracking-[0.02em] text-[#a7b8b2]">
                  Kampus
                </dt>
                <dd className="text-right text-[0.8438rem] leading-[1.45] font-semibold text-white max-[600px]:max-w-[62%]">
                  Universitas Bina Sarana Informatika
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-[18px] border-b border-white/[0.09] py-[11px] max-[600px]:gap-3">
                <dt className="shrink-0 text-[0.75rem] leading-[1.45] font-medium tracking-[0.02em] text-[#a7b8b2]">
                  Periode
                </dt>
                <dd className="text-right text-[0.8438rem] leading-[1.45] font-semibold text-white max-[600px]:max-w-[62%]">
                  2020 – 2024
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-[18px] border-b border-white/[0.09] py-[11px] max-[600px]:gap-3">
                <dt className="shrink-0 text-[0.75rem] leading-[1.45] font-medium tracking-[0.02em] text-[#a7b8b2]">
                  IPK
                </dt>
                <dd className="text-right text-[0.8438rem] leading-[1.45] font-semibold text-white max-[600px]:max-w-[62%]">
                  <strong className="inline-block font-display text-[1.5rem] leading-[0.9] font-bold tracking-[-0.03em] text-lime">
                    3.73
                  </strong>
                </dd>
              </div>
            </dl>
          </article>

          <div
            className="flex flex-col rounded-lg border border-[rgba(14,31,26,0.09)] bg-surface p-[clamp(24px,3vw,36px)] shadow-elev-1"
            aria-labelledby="skills-title"
          >
            <div className="flex items-start justify-between gap-4 max-[600px]:flex-col max-[600px]:gap-3">
              <div>
                <p className="font-mono text-[0.7rem] leading-[1.4] font-semibold tracking-[0.08em] text-cobalt uppercase">
                  Keahlian teknis
                </p>
                <h3
                  id="skills-title"
                  className="mt-[10px] max-w-[19ch] text-[clamp(1.5rem,2.1vw,1.95rem)] leading-[1.06] tracking-[-0.032em] max-[600px]:max-w-[22ch]"
                >
                  Alat kerja untuk membangun produk.
                </h3>
              </div>
              <span className="inline-flex min-h-[30px] shrink-0 items-center rounded-pill border border-line bg-paper px-[11px] py-1 font-mono text-[0.68rem] leading-none font-medium whitespace-nowrap text-ink-soft max-[600px]:-order-1">
                03 bidang
              </span>
            </div>

            <ul className="mt-[22px]">
              {skillGroups.map((group, index) => {
                const Icon = groupIcons[group.id]
                return (
                  <li
                    className="grid grid-cols-[46px_minmax(0,1fr)] items-start gap-4 border-t border-line py-[21px] max-[600px]:grid-cols-[42px_minmax(0,1fr)] max-[600px]:gap-[13px] max-[600px]:py-[19px]"
                    key={group.id}
                  >
                    <span
                      className={iconTileClass(groupTones[group.id], 'skill')}
                      aria-hidden="true"
                    >
                      <Icon size={21} strokeWidth={2.1} />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-[10px]">
                        <h4 className="text-[1.125rem] leading-[1.1] font-bold tracking-[-0.02em]">
                          {group.title}
                        </h4>
                        <span className="font-mono text-[0.66rem] leading-none font-medium text-ink-mute">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-[6px] max-w-[48ch] text-[0.875rem] leading-[1.62] text-ink-soft">
                        {group.note}
                      </p>
                      <ul
                        className="mt-[13px] flex flex-wrap gap-[7px]"
                        aria-label={`Keahlian ${group.title}`}
                      >
                        {group.items.map((item) => (
                          <li
                            className="inline-flex min-h-[30px] items-center rounded-pill border border-[rgba(14,31,26,0.09)] bg-[#eef1ea] px-3 py-1 font-body text-[0.7813rem] leading-[1.2] font-semibold whitespace-nowrap text-ink"
                            key={item}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="mt-auto flex items-center justify-between gap-4 rounded-md border border-line bg-paper py-[14px] pr-[14px] pl-4 max-[600px]:flex-col max-[600px]:items-stretch max-[600px]:gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-sm bg-ink text-lime"
                  aria-hidden="true"
                >
                  <GraduationCap size={20} strokeWidth={2.1} />
                </span>
                <div>
                  <p className="text-[0.8438rem] leading-[1.35] font-bold text-ink">
                    {certifications.length} sertifikasi &amp; pengalaman kerja
                  </p>
                  <p className="mt-[2px] text-[0.7813rem] leading-[1.45] text-ink-soft">
                    Dari desain grafis hingga mobile developer.
                  </p>
                </div>
              </div>
              <a
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-[6px] rounded-pill bg-ink px-[15px] text-[0.7813rem] leading-none font-bold whitespace-nowrap text-white [transition:background-color_0.2s_ease,translate_0.2s_var(--ease-snap)] hover:-translate-y-px hover:bg-cobalt [&_svg]:text-lime [&_svg]:[transition:translate_0.2s_var(--ease-snap)] hover:[&_svg]:translate-y-0.5 max-[600px]:w-full"
                href="#pengalaman"
              >
                Jejak belajar
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
