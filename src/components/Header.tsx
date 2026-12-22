import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Mail, Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { GitHubIcon } from './GithubIcon'
import { contact, navLinks } from '../data/portfolio'
import '../styles/header.css'

const SECTION_IDS = ['beranda', 'proyek', 'tentang', 'pengalaman', 'kontak'] as const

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

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
    >
      <div className="site-header__shell">
        <a
          className="brand"
          href="#beranda"
          aria-label="Aryo Putranto, kembali ke beranda"
          onClick={closeMenu}
        >
          <BrandMark className="brand__mark" />
          <span className="brand__name">
            <span className="brand__full">Aryo Putranto</span>
            <span className="brand__short">Aryo</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navigasi utama">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`site-nav__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="site-header__actions">
          <a
            className="btn btn--primary btn--sm header-cv"
            href={contact.cvUrl}
            download={contact.cvFileName}
          >
            <Download size={16} aria-hidden="true" />
            <span className="header-cv__full">Unduh CV</span>
            <span className="header-cv__short">CV</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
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
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Navigasi mobile">
            <ul className="mobile-menu__list">
              {navLinks.map((link, index) => {
                const isActive = active === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`mobile-menu__link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      <span>{link.label}</span>
                      <span className="mobile-menu__index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mobile-menu__foot">
            <a className="mobile-menu__contact" href={`mailto:${contact.email}`}>
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <a
              className="mobile-menu__contact"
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
