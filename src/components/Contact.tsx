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
import { buttonClass, container, iconTileClass } from '../lib/ui'
import { GitHubIcon } from './GithubIcon'
import { SparkMark } from './SparkMark'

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

const contactActionClass = `${buttonClass({ variant: 'lime', size: 'lg' })} max-[600px]:flex-[1_1_auto] max-[370px]:flex-[1_1_100%]`
const contactActionOutlineClass = `${buttonClass({ variant: 'outline-light', size: 'lg' })} max-[600px]:flex-[1_1_auto] max-[370px]:flex-[1_1_100%]`

const contactRowValueClass =
  'mt-[3px] inline-block text-[0.875rem] leading-[1.4] font-bold text-ink [overflow-wrap:break-word] [transition:color_0.18s_ease] hover:text-cobalt hover:underline hover:decoration-[1.5px] hover:underline-offset-[3px] max-[600px]:-my-[5px] max-[600px]:py-[5px] max-[600px]:text-[0.8125rem]'

const iconBtnBase =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-sm border [transition:background-color_0.18s_ease,border-color_0.18s_ease,color_0.18s_ease,translate_0.18s_var(--ease-snap),scale_0.18s_var(--ease-snap)]'
const iconBtnIdle = `${iconBtnBase} border-line bg-paper text-ink-soft hover:-translate-y-px hover:border-ink hover:bg-ink hover:text-white active:scale-95`
const iconBtnCopied = `${iconBtnBase} border-ink bg-ink text-lime hover:-translate-y-px active:scale-95`

const toastBase =
  'pointer-events-none fixed bottom-6 left-1/2 z-[600] flex max-w-[calc(100vw-32px)] items-center gap-[9px] rounded-pill border border-white/[0.14] bg-ink py-[11px] pr-[17px] pl-3 text-[0.8125rem] leading-[1.35] font-semibold text-white shadow-elev-2 [transition:opacity_0.22s_ease,translate_0.32s_var(--ease-snap)] max-[370px]:rounded-md'

const toastIconOk = 'bg-[rgba(216,243,106,0.16)] text-lime'
const toastIconError = 'bg-[rgba(255,162,138,0.18)] text-[#ffb9a6]'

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
    <section
      id="kontak"
      className="relative bg-paper pt-[clamp(72px,8.5vw,112px)] pb-[clamp(48px,6vw,72px)]"
      aria-labelledby="contact-title"
    >
      <div className={container}>
        <div className="relative isolate grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-[clamp(28px,4vw,56px)] overflow-hidden rounded-xl bg-cobalt p-[clamp(26px,4.2vw,54px)] text-white shadow-elev-1 max-[1020px]:grid-cols-1 max-[1020px]:gap-8 max-[600px]:gap-7 max-[600px]:rounded-lg max-[600px]:px-3 max-[600px]:pt-[26px] max-[600px]:pb-3">
          <SparkMark className="pointer-events-none absolute top-[clamp(20px,3vw,34px)] right-[clamp(22px,3.4vw,40px)] z-[-1] size-[clamp(24px,3vw,36px)] rotate-12 text-lime opacity-95" />

          <div className="relative z-[1] min-w-0 max-[600px]:px-2">
            <h2
              id="contact-title"
              className="max-w-[14ch] text-[clamp(2.35rem,4.5vw,3.95rem)] leading-[0.98] tracking-[-0.04em] text-white max-[1020px]:max-w-[15ch] max-[600px]:max-w-[13ch] max-[600px]:text-[clamp(2.15rem,10.6vw,2.85rem)]"
            >
              Punya ide atau peluang?{' '}
              <span className="text-lime">Mari ngobrol.</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[clamp(0.9688rem,1.1vw,1.0625rem)] leading-[1.7] text-on-cobalt-soft max-[1020px]:max-w-[52ch] max-[600px]:mt-[18px] max-[600px]:text-[0.9375rem]">
              Terbuka untuk diskusi proyek aplikasi web dan mobile, kolaborasi,
              atau sekadar bertukar pikiran soal produk digital.
            </p>

            <div className="mt-[30px] flex flex-wrap gap-3 max-[600px]:mt-6">
              <a className={contactActionClass} href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                Kirim email
              </a>
              <a
                className={contactActionOutlineClass}
                href={contact.cvUrl}
                download={contact.cvFileName}
              >
                <Download size={18} aria-hidden="true" />
                Unduh CV
              </a>
            </div>

            <p className="mt-[26px] flex items-center gap-[10px] text-[0.8125rem] leading-[1.5] font-semibold text-[#e6eaff] max-[600px]:mt-[22px] max-[600px]:text-[0.7813rem]">
              <span
                className="relative size-2 shrink-0 rounded-circle bg-lime"
                aria-hidden="true"
              />
              Siap diajak berkolaborasi sebagai Web &amp; Mobile Developer.
            </p>
          </div>

          <div className="relative z-[1] min-w-0 rounded-lg bg-white p-[clamp(18px,2.2vw,26px)] text-ink shadow-elev-1 max-[600px]:rounded-md max-[600px]:px-[14px] max-[600px]:py-[18px]">
            <div className="flex items-start justify-between gap-[14px] border-b border-line pb-4">
              <div>
                <p className="font-mono text-[0.68rem] leading-[1.4] font-semibold tracking-[0.08em] text-cobalt uppercase">
                  Kontak langsung
                </p>
                <h3 className="mt-[6px] max-w-[20ch] text-[clamp(1.2rem,1.8vw,1.45rem)] leading-[1.12] tracking-[-0.028em]">
                  Pilih kanal yang paling nyaman.
                </h3>
              </div>
              <span
                className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-sm bg-lime text-ink rotate-[-5deg]"
                aria-hidden="true"
              >
                <Send size={19} strokeWidth={2.1} />
              </span>
            </div>

            <ul className="flex flex-col">
              <li className="flex items-center gap-3 border-b border-line py-[15px] max-[600px]:gap-[10px] max-[600px]:py-[14px]">
                <span
                  className={iconTileClass('cobalt', 'contact')}
                  aria-hidden="true"
                >
                  <Mail size={19} strokeWidth={2.1} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] leading-[1.25] font-bold tracking-[0.06em] text-ink-mute uppercase">
                    Email
                  </p>
                  <a
                    className={contactRowValueClass}
                    href={`mailto:${contact.email}`}
                  >
                    aryopramudityas99
                    <wbr />
                    @gmail.com
                  </a>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-[6px] max-[600px]:gap-[5px] max-[370px]:flex-col">
                  <button
                    type="button"
                    className={
                      copiedField === 'email' ? iconBtnCopied : iconBtnIdle
                    }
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

              <li className="flex items-center gap-3 border-b border-line py-[15px] max-[600px]:gap-[10px] max-[600px]:py-[14px]">
                <span
                  className={iconTileClass('lime', 'contact')}
                  aria-hidden="true"
                >
                  <Phone size={19} strokeWidth={2.1} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] leading-[1.25] font-bold tracking-[0.06em] text-ink-mute uppercase">
                    Telepon / WhatsApp
                  </p>
                  <a
                    className={contactRowValueClass}
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-[6px] max-[600px]:gap-[5px] max-[370px]:flex-col">
                  <button
                    type="button"
                    className={
                      copiedField === 'phone' ? iconBtnCopied : iconBtnIdle
                    }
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
                    className={iconBtnIdle}
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Hubungi Aryo lewat WhatsApp"
                  >
                    <MessageCircle size={18} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3 border-b border-line py-[15px] max-[600px]:gap-[10px] max-[600px]:py-[14px]">
                <span
                  className={iconTileClass('ink', 'contact')}
                  aria-hidden="true"
                >
                  <GitHubIcon size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] leading-[1.25] font-bold tracking-[0.06em] text-ink-mute uppercase">
                    GitHub
                  </p>
                  <a
                    className={contactRowValueClass}
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/
                    <wbr />
                    Aryo820
                  </a>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-[6px] max-[600px]:gap-[5px] max-[370px]:flex-col">
                  <button
                    type="button"
                    className={
                      copiedField === 'github' ? iconBtnCopied : iconBtnIdle
                    }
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
                    className={iconBtnIdle}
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

            <div className="flex items-center gap-2 pt-[14px] text-[0.7813rem] leading-[1.4] text-ink-soft">
              <FileText
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="shrink-0 text-cobalt"
              />
              <span>CV lengkap tersedia dalam PDF.</span>
              <a
                className="ml-auto inline-flex min-h-8 items-center rounded-sm px-[6px] font-bold whitespace-nowrap text-cobalt underline decoration-[1.5px] underline-offset-[3px] [transition:color_0.18s_ease] hover:text-ink max-[600px]:-my-[6px] max-[600px]:min-h-11 max-[600px]:px-[10px]"
                href={contact.cvUrl}
                download={contact.cvFileName}
              >
                Unduh
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${toastBase} -translate-x-1/2 ${toast ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <>
            <span
              className={`inline-flex size-6 shrink-0 items-center justify-center rounded-circle ${toast.ok ? toastIconOk : toastIconError}`}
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
