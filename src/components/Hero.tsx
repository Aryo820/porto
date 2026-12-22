import { ArrowDown } from 'lucide-react'
import aryoPhoto from '../assets/aryo.png'
import { heroStats, techRail } from '../data/portfolio'
import { Workbench } from './Workbench'
import { buttonClass, container } from '../lib/ui'

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-clip pt-[clamp(124px,11vw,154px)] pb-[clamp(40px,5vw,64px)] max-[600px]:pt-[108px] max-[600px]:pb-10"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(14,31,26,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,31,26,0.045)_1px,transparent_1px)] bg-[length:68px_68px] [mask-image:radial-gradient(ellipse_88%_74%_at_48%_22%,#000_24%,transparent_78%)]"
        aria-hidden="true"
      />

      <div
        className={`${container} relative grid grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] items-center gap-[clamp(36px,4.6vw,64px)] pb-[clamp(44px,5.5vw,68px)] max-[960px]:grid-cols-1 max-[960px]:gap-11 max-[600px]:gap-9 max-[600px]:pb-10`}
      >
        <div className="relative z-[1] min-w-0 max-[960px]:max-w-[720px]">
          <div className="mb-[26px] flex flex-wrap items-center gap-x-3 gap-y-[10px] animate-[rise-in_0.7s_var(--ease-snap)_0.04s_both] max-[600px]:mb-[22px] max-[600px]:gap-[10px]">
            <span className="size-12 shrink-0 overflow-hidden rounded-circle bg-white shadow-[0_0_0_2px_var(--color-surface),0_0_0_4px_rgba(31,59,224,0.22)]">
              <img
                className="size-full scale-[1.08] object-cover"
                src={aryoPhoto}
                alt=""
                width={48}
                height={48}
              />
            </span>
            <div>
              <p className="font-display text-base leading-[1.25] font-bold tracking-[-0.01em] text-ink">
                Halo, saya Aryo Putranto.
              </p>
              <p className="mt-[2px] text-[0.8125rem] leading-[1.35] font-semibold text-ink-mute">
                Web &amp; Mobile Developer
              </p>
            </div>
            <span className="ml-auto inline-flex min-h-8 items-center gap-2 rounded-pill border border-line bg-white/[0.78] py-[5px] pr-[13px] pl-[11px] text-[0.75rem] leading-[1.2] font-bold whitespace-nowrap text-ink max-[600px]:order-3 max-[600px]:ml-0">
              <span
                className="size-2 shrink-0 rounded-circle bg-cobalt shadow-[0_0_0_4px_rgba(31,59,224,0.14)]"
                aria-hidden="true"
              />
              Terbuka untuk peluang
            </span>
          </div>

          <h1
            id="hero-title"
            className="max-w-[13ch] text-[clamp(2.7rem,5.15vw,4.65rem)] leading-[0.97] font-bold tracking-[-0.045em] animate-[rise-in_0.75s_var(--ease-snap)_0.1s_both] max-[960px]:max-w-[14ch] max-[960px]:text-[clamp(2.75rem,7vw,4.3rem)] max-[600px]:max-w-full max-[600px]:text-[clamp(2.5rem,11.6vw,3.4rem)]"
          >
            Dari masalah nyata, jadi aplikasi yang berguna
            <span className="text-cobalt">.</span>
          </h1>

          <p className="mt-6 max-w-[47ch] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.68] text-ink-soft animate-[rise-in_0.75s_var(--ease-snap)_0.18s_both] max-[600px]:mt-5 max-[600px]:text-[1rem]">
            Lulusan S1 Sistem Informasi yang mengembangkan aplikasi web dan
            mobile dengan Flutter, Firebase, PHP, dan MySQL. Saya suka
            mengubah alur yang rumit menjadi antarmuka yang jelas dan berguna.
          </p>

          <div className="mt-[30px] flex flex-wrap gap-3 animate-[rise-in_0.75s_var(--ease-snap)_0.25s_both] max-[600px]:mt-[26px] max-[380px]:[&>a]:flex-[1_1_100%]">
            <a className={buttonClass({ variant: 'primary' })} href="#proyek">
              Lihat proyek
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className={buttonClass({ variant: 'ghost' })} href="#kontak">
              Ajak kerja sama
            </a>
          </div>

          <dl className="mt-[38px] grid max-w-[560px] grid-cols-3 gap-0 border-t border-line-strong pt-[22px] animate-[rise-in_0.75s_var(--ease-snap)_0.32s_both] max-[600px]:mt-8 max-[600px]:pt-5">
            {heroStats.map((stat) => (
              <div
                className="flex min-w-0 flex-col-reverse gap-[5px] pr-[14px] not-first:border-l not-first:border-line not-first:pl-5 max-[600px]:pr-[10px] max-[600px]:not-first:pl-3"
                key={stat.label}
              >
                <dt className="text-[0.75rem] leading-[1.45] font-medium text-ink-soft max-[600px]:text-[0.72rem]">
                  {stat.label}
                </dt>
                <dd className="font-display text-[clamp(1.65rem,2.4vw,2.1rem)] leading-none font-bold tracking-[-0.035em] text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-[1] min-w-0 animate-[rise-in_0.9s_var(--ease-snap)_0.18s_both] max-[960px]:mx-auto max-[960px]:w-full max-[960px]:max-w-[640px]">
          <Workbench />
        </div>
      </div>

      <div className={container}>
        <div
          className="relative flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-b border-t-line-strong border-b-line py-[18px] animate-[soft-in_0.8s_ease_0.45s_both] max-[600px]:gap-x-5 max-[600px]:py-4"
          aria-label="Teknologi yang saya gunakan"
        >
          <span className="shrink-0 font-mono text-[0.72rem] leading-[1.4] font-semibold whitespace-nowrap text-cobalt">
            Tech stack
          </span>
          <ul className="flex min-w-0 flex-wrap items-center gap-y-2">
            {techRail.map((tool) => (
              <li
                className="inline-flex items-center text-[0.875rem] leading-[1.4] font-semibold whitespace-nowrap text-ink-soft [&:not(:last-child)]:after:mx-[14px] [&:not(:last-child)]:after:size-[5px] [&:not(:last-child)]:after:shrink-0 [&:not(:last-child)]:after:rounded-circle [&:not(:last-child)]:after:bg-[rgba(14,31,26,0.26)] [&:not(:last-child)]:after:content-[''] max-[600px]:text-[0.8125rem] max-[600px]:[&:not(:last-child)]:after:mx-[10px]"
                key={tool}
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
