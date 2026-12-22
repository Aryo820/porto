import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Mail, Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { GitHubIcon } from './GithubIcon'
import { contact, navLinks } from '../data/portfolio'
import { buttonClass } from '../lib/ui'

const SECTION_IDS = ['beranda', 'proyek', 'tentang', 'pengalaman', 'kontak'] as const

const shellBase =
  'pointer-events-auto mx-auto flex min-h-[62px] w-full max-w-site items-center gap-[14px] rounded-pill border py-2 pr-[9px] pl-[15px] transition-[background-color,border-color,box-shadow] duration-[250ms] [transition-timing-function:ease] max-[600px]:min-h-[58px] max-[600px]:py-[6px] max-[600px]:pr-[7px] max-[600px]:pl-[14px]'
const shellIdle =
  'border-[rgba(14,31,26,0.08)] bg-[rgba(250,251,247,0.84)] shadow-elev-1 backdrop-blur-[18px] backdrop-saturate-[1.3]'
const shellRaised =
  'border-[rgba(14,31,26,0.12)] bg-[rgba(255,255,255,0.95)] shadow-elev-2 backdrop-blur-[18px] backdrop-saturate-[1.3]'

const navLinkBase =
  'inline-flex min-h-11 items-center rounded-pill px-[15px] text-[0.875rem] leading-none font-semibold transition-[background-color,color] duration-200 [transition-timing-function:ease]'
const navLinkIdle =
  'text-ink-soft hover:bg-[rgba(14,31,26,0.055)] hover:text-ink'
const navLinkActive = 'bg-cobalt-soft text-cobalt'

const mobileLinkBase =
  'flex min-h-12 items-center justify-between rounded-sm px-[14px] text-base leading-[1.65] font-semibold transition-[background-color,color] duration-[180ms] [transition-timing-function:ease]'
const mobileLinkIdle = 'text-ink hover:bg-[rgba(14,31,26,0.05)]'
const mobileLinkActive = 'bg-cobalt-soft text-cobalt'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('beranda')
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 14)

      const probe = window.scrollY + window.innerHeight * 0.38
      let current: string = 'beranda'

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= probe) current = id
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      if (atBottom) current = 'kontak'

      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const closeMenu = () => setOpen(false)
  const raised = scrolled || open

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed top-3 right-0 left-0 z-[100] px-gutter max-[600px]:top-[10px]"
    >
      <div className={`${shellBase} ${raised ? shellRaised : shellIdle}`}>
        <a
          className="inline-flex min-h-11 items-center gap-[10px] rounded-sm pr-2 font-display text-[1.1875rem] leading-none font-bold tracking-[-0.025em] whitespace-nowrap text-ink"
          href="#beranda"
          aria-label="Aryo Putranto, kembali ke beranda"
          onClick={closeMenu}
        >
          <BrandMark className="size-8 shrink-0" />
          <span className="max-[350px]:hidden">
            <span className="max-[600px]:hidden">Aryo Putranto</span>
            <span className="hidden max-[600px]:inline">Aryo</span>
          </span>
        </a>

        <nav
          className="mx-auto flex items-center gap-[2px] max-[900px]:hidden"
          aria-label="Navigasi utama"
        >
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`${navLinkBase} ${isActive ? navLinkActive : navLinkIdle}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            className={buttonClass({ variant: 'primary', size: 'sm' })}
            href={contact.cvUrl}
            download={contact.cvFileName}
          >
            <Download size={16} aria-hidden="true" />
            <span className="max-[600px]:hidden">Unduh CV</span>
            <span className="hidden max-[600px]:inline">CV</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="hidden size-11 items-center justify-center rounded-circle bg-[rgba(14,31,26,0.06)] text-ink [transition:background-color_0.2s_ease,transform_0.2s_var(--ease-snap)] hover:bg-[rgba(14,31,26,0.11)] active:scale-95 max-[900px]:inline-flex"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="pointer-events-auto animate-menu-in mx-auto mt-2 w-full max-w-site rounded-md border border-line bg-white p-[10px] shadow-elev-2"
        >
          <nav aria-label="Navigasi mobile">
            <ul className="flex flex-col gap-[2px]">
              {navLinks.map((link, index) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`${mobileLinkBase} ${isActive ? mobileLinkActive : mobileLinkIdle}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      <span>{link.label}</span>
                      <span
                        className={`font-mono text-[0.72rem] font-medium ${isActive ? 'text-cobalt' : 'text-ink-mute'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-2 flex flex-col gap-[2px] border-t border-line pt-2">
            <a
              className="flex min-h-11 items-center gap-[9px] rounded-sm px-[14px] text-[0.8125rem] leading-[1.35] font-semibold text-ink-soft [overflow-wrap:anywhere] transition-[background-color,color] duration-[180ms] [transition-timing-function:ease] hover:bg-[rgba(14,31,26,0.05)] hover:text-ink [&_svg]:shrink-0"
              href={`mailto:${contact.email}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <a
              className="flex min-h-11 items-center gap-[9px] rounded-sm px-[14px] text-[0.8125rem] leading-[1.35] font-semibold text-ink-soft [overflow-wrap:anywhere] transition-[background-color,color] duration-[180ms] [transition-timing-function:ease] hover:bg-[rgba(14,31,26,0.05)] hover:text-ink [&_svg]:shrink-0"
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={16} />
              <span>Aryo820</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
