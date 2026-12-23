import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { Check, CircleAlert, Lightbulb, X } from 'lucide-react'
import type { Project } from '../data/portfolio'
import { ProjectArt } from './ProjectArt'
import { buttonClass, tagClass } from '../lib/ui'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

const modalClass =
  'm-auto max-h-[min(860px,calc(100dvh_-_32px))] w-[min(1040px,calc(100vw_-_32px))] max-w-none overflow-hidden rounded-md border border-border bg-surface p-0 text-text open:animate-modal-in backdrop:animate-backdrop-in backdrop:bg-[rgba(4,10,9,0.82)] max-[600px]:max-h-[calc(100dvh_-_20px)] max-[600px]:w-[calc(100vw_-_20px)]'

const modalSurfaceClass =
  'flex max-h-[min(860px,calc(100dvh_-_32px))] flex-col max-[600px]:max-h-[calc(100dvh_-_20px)]'

const modalCloseClass =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-text transition-colors duration-[180ms] hover:border-primary hover:text-primary'

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className={modalClass}
      aria-labelledby={project ? 'project-modal-title' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
    >
      {project && (
        <div className={modalSurfaceClass}>
          <header className="flex shrink-0 items-center justify-between gap-md border-b border-border bg-surface-raised py-sm pr-sm pl-lg max-[600px]:pr-sm max-[600px]:pl-md">
            <p className="flex min-w-0 flex-wrap items-center gap-sm font-title text-pixel-label text-muted">
              <span className="inline-flex items-center rounded-sm border border-border bg-bg px-sm py-xs font-title text-pixel-label text-primary">
                {project.index}
              </span>
              <span className="text-text">STUDI KASUS</span>
              <span aria-hidden="true">/</span>
              <span className="text-primary">{project.category}</span>
            </p>
            <button
              type="button"
              className={modalCloseClass}
              onClick={onClose}
              aria-label="Tutup studi kasus"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="grid min-h-0 auto-rows-max grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] overflow-y-auto overscroll-contain max-[780px]:grid-cols-1">
            <div className="flex items-center justify-center bg-bg p-lg max-[780px]:p-md">
              <div className="w-full max-w-[430px] max-[780px]:max-w-[360px]">
                <div className="aspect-[420/260] overflow-hidden rounded-sm border border-border">
                  <ProjectArt id={project.id} />
                </div>
              </div>
            </div>

            <div className="bg-surface p-[clamp(24px,3.4vw,42px)] max-[600px]:px-md max-[600px]:py-lg">
              <p className="font-title text-pixel-label text-primary">
                {project.tagline}
              </p>
              <h2
                id="project-modal-title"
                className="mt-sm font-display text-headline-lg text-text text-balance lg:text-display-lg"
              >
                {project.title}
              </h2>
              <p className="mt-md font-body text-body-md text-muted text-pretty">
                {project.overview}
              </p>

              <div className="mt-lg">
                <h3 className="font-title text-pixel-label text-muted">
                  FITUR UTAMA
                </h3>
                <ul className="mt-md flex flex-col gap-sm">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-sm font-body text-body-sm text-text"
                    >
                      <span
                        className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary/15 text-primary"
                        aria-hidden="true"
                      >
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-lg grid grid-cols-2 gap-md max-[540px]:grid-cols-1">
                <div className="rounded-sm border border-border bg-surface-raised p-md">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm bg-primary/15 text-primary"
                      aria-hidden="true"
                    >
                      <CircleAlert size={14} strokeWidth={2.4} />
                    </span>
                    Masalah
                  </p>
                  <p className="mt-sm font-body text-body-sm text-muted">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-sm border border-border bg-surface-raised p-md">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm bg-highlight/15 text-highlight"
                      aria-hidden="true"
                    >
                      <Lightbulb size={14} strokeWidth={2.4} />
                    </span>
                    Solusi
                  </p>
                  <p className="mt-sm font-body text-body-sm text-muted">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-lg border-t border-border pt-lg">
                <h3 className="font-title text-pixel-label text-muted">
                  TEKNOLOGI
                </h3>
                <ul className="mt-sm flex flex-wrap gap-sm">
                  {project.stack.map((item) => (
                    <li key={item} className={tagClass}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-lg flex flex-wrap gap-sm max-[600px]:flex-col">
                <a
                  className={`${buttonClass({ variant: 'primary', size: 'modal' })} max-[600px]:w-full`}
                  href="#kontak"
                  onClick={onClose}
                >
                  Diskusikan proyek serupa
                </a>
                <button
                  type="button"
                  className={`${buttonClass({ variant: 'secondary', size: 'modal' })} max-[600px]:w-full`}
                  onClick={onClose}
                >
                  Kembali
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
