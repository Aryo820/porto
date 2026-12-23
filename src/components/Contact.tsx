import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { contact } from "../data/portfolio";
import { buttonClass, container, fieldClass, pixelLabel } from "../lib/ui";
import { GitHubIcon } from "./GithubIcon";

const labelClass = "font-title text-pixel-label text-text";
const iconBtnClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-[180ms] hover:border-primary hover:text-primary";

export function Contact() {
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Pesan dari portofolio — ${name}`;
    const body = `Halo Aryo,\n\n${message}\n\nSalam,\n${name}\n${email}`;
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setFormStatus(`Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi. Kalau tidak terbuka, kirim langsung ke ${contact.email}.`);
  };

  return (
    <section id="kontak" aria-labelledby="contact-title" className={`${container} py-2xl pb-3xl`}>
      <div className="bg-surface mx-auto p-lg sm:p-xl border border-border rounded-md w-full max-w-[680px]">
        <div className="flex flex-col items-start sm:items-center gap-sm text-left sm:text-center">
          <span className={pixelLabel}>TETAP TERHUBUNG</span>
          <h2 id="contact-title" className="font-display text-headline-lg text-text max-[340px]:text-headline-md text-balance">
            Tinggalkan kontakmu
          </h2>
          <p className="mt-xs max-w-[52ch] font-body text-body-md text-muted text-pretty">Punya ide proyek, peluang kerja, atau pertanyaan? Tinggalkan pesan di bawah dan saya akan membalas lewat email.</p>
        </div>

        <form className="flex flex-col gap-lg mt-xl" aria-describedby="contact-form-hint" onSubmit={handleSubmit}>
          <div className="gap-md grid grid-cols-1 sm:grid-cols-2">
            <div className="flex flex-col gap-xs">
              <label htmlFor="contact-name" className={labelClass}>
                Nama
              </label>
              <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Nama kamu" className={fieldClass} />
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="contact-email" className={labelClass}>
                Email
              </label>
              <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="kamu@email.com" className={fieldClass} />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <label htmlFor="contact-message" className={labelClass}>
              Pesan
            </label>
            <textarea id="contact-message" name="message" rows={5} required placeholder="Ceritakan sedikit tentang proyek atau peluangnya..." className={`${fieldClass} resize-y`} />
          </div>

          <div className="flex flex-col items-center gap-md">
            <button type="submit" className={`${buttonClass({ variant: "primary", size: "lg" })} max-[600px]:w-full`}>
              Kirim pesan
              <Send size={17} aria-hidden="true" />
            </button>
            <p id="contact-form-hint" className="max-w-[46ch] font-body text-body-sm text-muted text-center">
              Tidak ada data yang dikirim atau disimpan di situs ini.
            </p>
          </div>

          <div role="status" aria-live="polite" aria-atomic="true" className="text-center">
            {formStatus && <p className="inline-block bg-surface-raised px-md py-sm border border-primary/50 rounded-sm font-body text-body-sm text-primary text-left">{formStatus}</p>}
          </div>
        </form>
      </div>

      <div className="flex items-center gap-md my-2xl" aria-hidden="true">
        <span className="flex-1 bg-border h-px" />
        <span className="inline-flex justify-center items-center bg-surface border border-border rounded-full size-10 shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 8L4 12L8 16" stroke="#67E8A5" strokeWidth="2" strokeLinecap="square" />
            <path d="M16 8L20 12L16 16" stroke="#67E8A5" strokeWidth="2" strokeLinecap="square" />
            <path d="M13.5 6.5L10.5 17.5" stroke="#A78BFA" strokeWidth="2" strokeLinecap="square" />
          </svg>
        </span>
        <span className="flex-1 bg-border h-px" />
      </div>

      <div className="relative bg-[linear-gradient(135deg,rgba(103,232,165,0.12),rgba(23,40,36,0)_42%,rgba(167,139,250,0.18))] bg-surface-raised mx-auto p-lg sm:p-xl border border-primary/60 rounded-md w-full max-w-[840px] text-center">
        <span className="top-2 left-2 absolute bg-primary size-2" aria-hidden="true" />
        <span className="top-2 right-2 absolute bg-primary size-2" aria-hidden="true" />
        <span className="bottom-2 left-2 absolute bg-primary size-2" aria-hidden="true" />
        <span className="right-2 bottom-2 absolute bg-primary size-2" aria-hidden="true" />

        <h3 className="font-display text-display-lg-mobile text-text lg:text-display-lg text-balance">
          Punya ide atau peluang? <span className="text-primary">Mari ngobrol.</span>
        </h3>
        <p className="mx-auto mt-md max-w-[54ch] font-body text-body-lg text-muted text-pretty">
          Terbuka untuk diskusi proyek aplikasi web dan mobile, kolaborasi, atau sekadar bertukar pikiran soal produk digital. Hubungi saya langsung lewat email atau GitHub.
        </p>

        <div className="flex flex-col items-center gap-md mt-xl">
          <a href={`mailto:${contact.email}`} className={buttonClass({ variant: "primary", size: "lg" })}>
            <Mail size={18} aria-hidden="true" />
            Kirim Email
          </a>

          <a href={contact.githubUrl} target="_blank" rel="noreferrer" aria-label="Buka profil GitHub Aryo820" className={iconBtnClass}>
            <GitHubIcon size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
