import { ArrowUp } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { navLinks } from '../data/portfolio'
import '../styles/footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              className="site-footer__logo"
              href="#beranda"
              aria-label="Aryo Putranto, kembali ke beranda"
            >
              <BrandMark className="site-footer__mark" />
              <span>Aryo Putranto</span>
            </a>
            <p className="site-footer__tagline">
              Web &amp; Mobile Developer. Membangun aplikasi web dan mobile
              yang jelas, berguna, dan nyaman dipakai.
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Navigasi footer">
            <a href="#beranda">Beranda</a>
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="site-footer__back-top" href="#beranda">
            <ArrowUp size={16} aria-hidden="true" />
            Ke atas
          </a>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 Aryo Putranto Pramudityas. Seluruh hak cipta dilindungi.</p>
          <p>Dibangun dengan React, TypeScript &amp; Vite.</p>
        </div>
      </div>
    </footer>
  )
}
