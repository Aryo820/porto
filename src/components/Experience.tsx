import {
  Award,
  Briefcase,
  Clapperboard,
  GraduationCap,
} from 'lucide-react'
import { certifications } from '../data/portfolio'
import { SparkMark } from './SparkMark'
import '../styles/experience.css'

export function Experience() {
  return (
    <section
      id="pengalaman"
      className="section experience"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-head section-head--dark">
          <div>
            <span className="section-kicker section-kicker--dark">
              Pengalaman &amp; sertifikasi
            </span>
            <h2 id="experience-title" className="section-head__title">
              Belajar terus,{' '}
              <span className="experience__accent">lalu dipraktikkan.</span>
            </h2>
          </div>
          <p className="section-head__lead">
            Pengalaman kerja di BPK Jakarta dan perjalanan sertifikasi yang
            membentuk cara saya bekerja secara teknis, kreatif, dan
            kolaboratif.
          </p>
        </div>

        <div className="experience__grid">
          <article className="xp-card xp-card--work" aria-labelledby="xp-role">
            <div className="xp-card__top">
              <span className="xp-card__icon" aria-hidden="true">
                <Briefcase size={20} strokeWidth={2.2} />
              </span>
              <span className="xp-card__label">Pengalaman kerja</span>
              <span className="xp-card__period">Jakarta · 2023</span>
            </div>

            <p className="xp-card__org">
              Badan Pemeriksa Keuangan (BPK)
            </p>
            <h3 id="xp-role" className="xp-card__role">
              Analis Teknologi Pembelajaran
            </h3>

            <ul className="xp-card__list">
              <li>
                Memproduksi 50+ konten foto dan video profesional untuk
                kebutuhan profil dan dokumentasi Badan Pemeriksa Keuangan.
              </li>
              <li>
                Mengedit footage video pada Divisi Teknologi Pembelajaran
                menggunakan Adobe Premiere Pro, mencakup pemotongan klip,
                penambahan transisi, color grading, dan sinkronisasi audio.
              </li>
              <li>
                Berkolaborasi dengan tim untuk memastikan konten visual sesuai
                dengan standar dan identitas institusi.
              </li>
            </ul>

            <div className="xp-highlight">
              <span className="xp-highlight__num" aria-hidden="true">
                50+
              </span>
              <div className="xp-highlight__copy">
                <p className="xp-highlight__title">
                  <span className="sr-only">50+ </span>konten foto &amp; video
                  profesional
                </p>
                <p className="xp-highlight__sub">
                  Diproduksi untuk profil dan dokumentasi BPK.
                </p>
              </div>
              <span className="xp-highlight__icon" aria-hidden="true">
                <Clapperboard size={20} strokeWidth={2.1} />
              </span>
            </div>
          </article>

          <article className="xp-card xp-card--edu" aria-labelledby="xp-edu">
            <div className="xp-card__top">
              <span className="xp-card__icon" aria-hidden="true">
                <GraduationCap size={20} strokeWidth={2.2} />
              </span>
              <span className="xp-card__label">Pendidikan</span>
              <span className="xp-card__period">2020 – 2024</span>
            </div>

            <div className="xp-edu__body">
              <SparkMark className="xp-edu__spark" />
              <p className="xp-edu__degree">S1 Sistem Informasi</p>
              <h3 id="xp-edu" className="xp-edu__campus">
                Universitas Bina Sarana Informatika
              </h3>
            </div>

            <div className="xp-edu__gpa">
              <span className="xp-edu__gpa-label">IPK</span>
              <span className="xp-edu__gpa-value">3.73</span>
            </div>

            <p className="xp-edu__note">
              Bekal utama untuk memahami kebutuhan pengguna, alur data, dan
              perancangan sistem.
            </p>
          </article>
        </div>

        <div className="certs">
          <div className="certs__head">
            <div>
              <p className="certs__eyebrow">Sertifikasi</p>
              <h3 className="certs__title">
                Empat sertifikasi, satu arah yang terus berkembang.
              </h3>
            </div>
            <p className="certs__lead">
              Dari desain grafis, editing video, hingga pengembangan web dan
              mobile.
            </p>
          </div>

          <ol className="certs__grid">
            {certifications.map((certification, index) => (
              <li className="cert-card" key={`${certification.year}-${certification.title}`}>
                <div className="cert-card__top">
                  <span className="cert-card__year">{certification.year}</span>
                  <span className="cert-card__icon" aria-hidden="true">
                    <Award size={17} strokeWidth={2.1} />
                  </span>
                </div>
                <h4 className="cert-card__title">{certification.title}</h4>
                <p className="cert-card__issuer">{certification.issuer}</p>
                <p className="cert-card__summary">{certification.summary}</p>
                <span className="cert-card__num" aria-hidden="true">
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
