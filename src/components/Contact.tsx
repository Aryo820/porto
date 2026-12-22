import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Copy,
  Download,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { contact } from '../data/portfolio'
import { GitHubIcon } from './GithubIcon'
import { SparkMark } from './SparkMark'
import '../styles/contact.css'

type CopyField = 'email' | 'phone' | 'github'

type ToastState = {
  id: number
  message: string
  ok: boolean
} | null

async function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Falls through to the legacy path when clipboard access is blocked.
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '0'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

const COPY_MESSAGES: Record<CopyField, string> = {
  email: 'Alamat email berhasil disalin.',
  phone: 'Nomor telepon berhasil disalin.',
  github: 'Tautan GitHub berhasil disalin.',
}

export function Contact() {
  const [toast, setToast] = useState<ToastState>(null)
  const [copiedField, setCopiedField] = useState<CopyField | null>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async (field: CopyField, value: string) => {
    const ok = await copyToClipboard(value)

    setCopiedField(ok ? field : null)
    setToast((previous) => ({
      id: (previous?.id ?? 0) + 1,
      message: ok
        ? COPY_MESSAGES[field]
        : 'Gagal menyalin otomatis. Silakan salin secara manual.',
      ok,
    }))

    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setToast(null)
      setCopiedField(null)
      timerRef.current = null
    }, 2800)
  }

  return (
    <section id="kontak" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel">
          <SparkMark className="contact__spark" />

          <div className="contact__copy">
            <h2 id="contact-title" className="contact__title">
              Punya ide atau peluang?{' '}
              <span className="contact__title-accent">Mari ngobrol.</span>
            </h2>
            <p className="contact__lead">
              Terbuka untuk diskusi proyek aplikasi web dan mobile, kolaborasi,
              atau sekadar bertukar pikiran soal produk digital.
            </p>

            <div className="contact__actions">
              <a className="btn btn--lime" href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                Kirim email
              </a>
              <a
                className="btn btn--outline-light"
                href={contact.cvUrl}
                download={contact.cvFileName}
              >
                <Download size={18} aria-hidden="true" />
                Unduh CV
              </a>
            </div>

            <p className="contact__note">
              <span className="contact__note-dot" aria-hidden="true" />
              Siap diajak berkolaborasi sebagai Web &amp; Mobile Developer.
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-card__head">
              <div>
                <p className="contact-card__eyebrow">Kontak langsung</p>
                <h3 className="contact-card__title">
                  Pilih kanal yang paling nyaman.
                </h3>
              </div>
              <span className="contact-card__head-icon" aria-hidden="true">
                <Send size={19} strokeWidth={2.1} />
              </span>
            </div>

            <ul className="contact-card__list">
              <li className="contact-row">
                <span
                  className="contact-row__icon contact-row__icon--cobalt"
                  aria-hidden="true"
                >
                  <Mail size={19} strokeWidth={2.1} />
                </span>
                <div className="contact-row__body">
                  <p className="contact-row__label">Email</p>
                  <a
                    className="contact-row__value"
                    href={`mailto:${contact.email}`}
                  >
                    aryopramudityas99
                    <wbr />
                    @gmail.com
                  </a>
                </div>
                <div className="contact-row__tools">
                  <button
                    type="button"
                    className={`icon-btn${copiedField === 'email' ? ' is-copied' : ''}`}
                    onClick={() => handleCopy('email', contact.email)}
                    aria-label={
                      copiedField === 'email'
                        ? 'Alamat email berhasil disalin'
                        : 'Salin alamat email'
                    }
                  >
                    {copiedField === 'email' ? (
                      <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                    ) : (
                      <Copy size={17} strokeWidth={2.1} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </li>

              <li className="contact-row">
                <span
                  className="contact-row__icon contact-row__icon--lime"
                  aria-hidden="true"
                >
                  <Phone size={19} strokeWidth={2.1} />
                </span>
                <div className="contact-row__body">
                  <p className="contact-row__label">Telepon / WhatsApp</p>
                  <a
                    className="contact-row__value"
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
                <div className="contact-row__tools">
                  <button
                    type="button"
                    className={`icon-btn${copiedField === 'phone' ? ' is-copied' : ''}`}
                    onClick={() => handleCopy('phone', contact.phoneRaw)}
                    aria-label={
                      copiedField === 'phone'
                        ? 'Nomor telepon berhasil disalin'
                        : 'Salin nomor telepon'
                    }
                  >
                    {copiedField === 'phone' ? (
                      <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                    ) : (
                      <Copy size={17} strokeWidth={2.1} aria-hidden="true" />
                    )}
                  </button>
                  <a
                    className="icon-btn"
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Hubungi Aryo lewat WhatsApp"
                  >
                    <MessageCircle size={18} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="contact-row">
                <span
                  className="contact-row__icon contact-row__icon--ink"
                  aria-hidden="true"
                >
                  <GitHubIcon size={19} />
                </span>
                <div className="contact-row__body">
                  <p className="contact-row__label">GitHub</p>
                  <a
                    className="contact-row__value"
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/
                    <wbr />
                    Aryo820
                  </a>
                </div>
                <div className="contact-row__tools">
                  <button
                    type="button"
                    className={`icon-btn${copiedField === 'github' ? ' is-copied' : ''}`}
                    onClick={() => handleCopy('github', contact.githubUrl)}
                    aria-label={
                      copiedField === 'github'
                        ? 'Tautan GitHub berhasil disalin'
                        : 'Salin tautan GitHub'
                    }
                  >
                    {copiedField === 'github' ? (
                      <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                    ) : (
                      <Copy size={17} strokeWidth={2.1} aria-hidden="true" />
                    )}
                  </button>
                  <a
                    className="icon-btn"
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Buka profil GitHub Aryo820"
                  >
                    <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </li>
            </ul>

            <div className="contact-card__foot">
              <FileText size={16} strokeWidth={2} aria-hidden="true" />
              <span>CV lengkap tersedia dalam PDF.</span>
              <a href={contact.cvUrl} download={contact.cvFileName}>
                Unduh
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`copy-toast${toast ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <>
            <span
              className={`copy-toast__icon${toast.ok ? '' : ' is-error'}`}
              aria-hidden="true"
            >
              {toast.ok ? (
                <Check size={15} strokeWidth={3} />
              ) : (
                <CircleAlert size={15} strokeWidth={2.4} />
              )}
            </span>
            <span key={toast.id}>{toast.message}</span>
          </>
        )}
      </div>
    </section>
  )
}
