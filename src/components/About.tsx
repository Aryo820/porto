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
import '../styles/about.css'

const groupIcons: Record<SkillGroupId, typeof Smartphone> = {
  mobile: Smartphone,
  web: Code2,
  tools: PenTool,
}

const groupTones: Record<SkillGroupId, string> = {
  mobile: 'cobalt',
  web: 'lime',
  tools: 'ink',
}

export function About() {
  return (
    <section id="tentang" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 id="about-title" className="section-head__title">
              Saya suka membuat hal rumit jadi{' '}
              <span className="about__highlight">mudah dipakai.</span>
            </h2>
          </div>
          <p className="section-head__lead">
            Bagi saya, aplikasi yang baik bukan yang paling banyak fiturnya,
            melainkan yang alurnya jelas dan benar-benar membantu penggunanya.
          </p>
        </div>

        <div className="about__grid">
          <article className="profile-card" aria-labelledby="profile-name">
            <div className="profile-card__top">
              <span className="profile-card__eyebrow">Profil singkat</span>
              <span className="profile-card__tag">S1 · 2024</span>
            </div>

            <div className="profile-card__portrait" aria-hidden="true">
              <div className="profile-card__portrait-frame">
                <img
                  src={aryoPhoto}
                  alt=""
                  width={172}
                  height={172}
                  loading="lazy"
                />
              </div>
              <span className="profile-card__badge">
                <Smartphone size={20} strokeWidth={2.2} />
              </span>
            </div>

            <div className="profile-card__identity">
              <h3 id="profile-name" className="profile-card__name">
                Aryo Putranto Pramudityas
              </h3>
              <p className="profile-card__role">Web &amp; Mobile Developer</p>
            </div>

            <p className="profile-card__bio">
              Lulusan S1 Sistem Informasi yang memiliki minat dalam
              pengembangan aplikasi web dan mobile. Terbiasa
              mengimplementasikan fitur aplikasi, mengelola data, serta
              mengintegrasikan layanan untuk mendukung kebutuhan pengguna.
            </p>

            <dl className="profile-card__facts">
              <div className="profile-card__fact">
                <dt>Pendidikan</dt>
                <dd>S1 Sistem Informasi</dd>
              </div>
              <div className="profile-card__fact">
                <dt>Kampus</dt>
                <dd>Universitas Bina Sarana Informatika</dd>
              </div>
              <div className="profile-card__fact">
                <dt>Periode</dt>
                <dd>2020 – 2024</dd>
              </div>
              <div className="profile-card__fact">
                <dt>IPK</dt>
                <dd>
                  <strong className="profile-card__gpa">3.73</strong>
                </dd>
              </div>
            </dl>
          </article>

          <div className="skills-board" aria-labelledby="skills-title">
            <div className="skills-board__head">
              <div>
                <p className="skills-board__eyebrow">Keahlian teknis</p>
                <h3 id="skills-title" className="skills-board__title">
                  Alat kerja untuk membangun produk.
                </h3>
              </div>
              <span className="skills-board__count">03 bidang</span>
            </div>

            <ul className="skills-board__list">
              {skillGroups.map((group, index) => {
                const Icon = groupIcons[group.id]
                return (
                  <li className="skill-row" key={group.id}>
                    <span
                      className={`icon-tile icon-tile--${groupTones[group.id]}`}
                      aria-hidden="true"
                    >
                      <Icon size={21} strokeWidth={2.1} />
                    </span>
                    <div>
                      <div className="skill-row__head">
                        <h4 className="skill-row__title">{group.title}</h4>
                        <span className="skill-row__index">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="skill-row__note">{group.note}</p>
                      <ul
                        className="skill-row__items"
                        aria-label={`Keahlian ${group.title}`}
                      >
                        {group.items.map((item) => (
                          <li className="tag" key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="skills-board__foot">
              <div className="skills-board__foot-text">
                <span className="skills-board__foot-icon" aria-hidden="true">
                  <GraduationCap size={20} strokeWidth={2.1} />
                </span>
                <div>
                  <p className="skills-board__foot-title">
                    {certifications.length} sertifikasi &amp; pengalaman kerja
                  </p>
                  <p className="skills-board__foot-sub">
                    Dari desain grafis hingga mobile developer.
                  </p>
                </div>
              </div>
              <a className="skills-board__link" href="#pengalaman">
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
