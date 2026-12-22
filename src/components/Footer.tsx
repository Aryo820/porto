import { ArrowUp } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { navLinks } from '../data/portfolio'
import { container } from '../lib/ui'

export function Footer() {
  return (
    <footer className="isolate relative overflow-hidden rounded-t-xl bg-ink pt-[42px] pb-[22px] text-white max-[600px]:rounded-t-lg max-[600px]:pt-[34px]">
      <div className={container}>
        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-7 max-[600px]:gap-[18px]">
          <div className="max-w-[340px] max-[900px]:max-w-[460px] max-[900px]:flex-[1_1_100%]">
            <a
              className="inline-flex min-h-11 items-center gap-[10px] rounded-sm font-display text-[1.2rem] leading-none font-bold tracking-[-0.025em] text-white"
              href="#beranda"
              aria-label="Aryo Putranto, kembali ke beranda"
            >
              <BrandMark className="size-8 shrink-0" />
              <span>Aryo Putranto</span>
            </a>
            <p className="mt-[10px] text-[0.8438rem] leading-[1.68] text-on-dark-soft">
              Web &amp; Mobile Developer. Membangun aplikasi web dan mobile
              yang jelas, berguna, dan nyaman dipakai.
            </p>
          </div>

          <nav
            className="mt-[2px] flex flex-wrap items-center gap-x-[6px] gap-y-[2px] max-[600px]:order-3 max-[600px]:mt-[-4px] max-[600px]:flex-[1_1_100%] max-[900px]:ml-[-12px]"
            aria-label="Navigasi footer"
          >
            {[{ id: 'beranda', label: 'Beranda' }, ...navLinks].map((link) => (
              <a
                key={link.id}
                className="inline-flex min-h-11 items-center rounded-pill px-3 text-[0.8438rem] leading-none font-semibold text-[#d7e1dc] transition-[background-color,color] duration-200 [transition-timing-function:ease] hover:bg-white/[0.08] hover:text-lime"
                href={`#${link.id}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            className="inline-flex min-h-11 items-center gap-[7px] rounded-pill border border-white/[0.18] px-4 text-[0.8125rem] leading-none font-bold whitespace-nowrap text-white transition-[border-color,background-color,color] duration-200 [transition-timing-function:ease] hover:border-lime hover:bg-lime hover:text-ink max-[900px]:ml-auto [&_svg]:text-lime [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-snap hover:[&_svg]:-translate-y-0.5 hover:[&_svg]:text-ink"
            href="#beranda"
          >
            <ArrowUp size={16} aria-hidden="true" />
            Ke atas
          </a>
        </div>

        <div className="mt-[30px] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/[0.12] pt-[18px] text-xs leading-[1.5] text-on-dark-soft max-[600px]:mt-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[5px]">
          <p>© 2026 Aryo Putranto Pramudityas. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan React, TypeScript &amp; Vite.</p>
        </div>
      </div>
    </footer>
  )
}
