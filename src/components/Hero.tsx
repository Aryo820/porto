import { ArrowDown } from 'lucide-react'
import aryoPhoto from '../assets/aryo.png'
import { heroStats, techRail } from '../data/portfolio'
import { Workbench } from './Workbench'
import '../styles/hero.css'

export function Hero() {
  return (
    <section id="beranda" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__intro">
            <span className="hero__avatar">
              <img src={aryoPhoto} alt="" width={48} height={48} />
            </span>
            <div>
              <p className="hero__hello">Halo, saya Aryo Putranto.</p>
              <p className="hero__role">Web &amp; Mobile Developer</p>
            </div>
            <span className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              Terbuka untuk peluang
            </span>
          </div>

          <h1 id="hero-title" className="hero__title">
            Dari masalah nyata, jadi aplikasi yang berguna
            <span className="dot-cobalt">.</span>
          </h1>

          <p className="hero__lead">
            Lulusan S1 Sistem Informasi yang mengembangkan aplikasi web dan
            mobile dengan Flutter, Firebase, PHP, dan MySQL. Saya suka
            mengubah alur yang rumit menjadi antarmuka yang jelas dan berguna.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#proyek">
              Lihat proyek
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#kontak">
              Ajak kerja sama
            </a>
          </div>

          <dl className="hero__stats">
            {heroStats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <dt className="hero__stat-label">{stat.label}</dt>
                <dd className="hero__stat-value">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual">
          <Workbench />
        </div>
      </div>

      <div className="container">
        <div className="tool-rail" aria-label="Teknologi yang saya gunakan">
          <span className="tool-rail__label">Tech stack</span>
          <ul className="tool-rail__list">
            {techRail.map((tool) => (
              <li className="tool-rail__item" key={tool}>
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
