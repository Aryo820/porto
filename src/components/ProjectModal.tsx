import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { Check, X } from 'lucide-react'
import type { Project } from '../data/portfolio'
import { ProjectArt } from './ProjectArt'
import { buttonClass, tagClass } from '../lib/ui'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

const modalClass =
  'm-auto max-h-[min(860px,calc(100dvh_-_36px))] w-[min(1040px,calc(100vw_-_36px))] max-w-none overflow-hidden rounded-lg border-0 bg-paper p-0 text-ink shadow-elev-3 open:animate-modal-in backdrop:animate-backdrop-in backdrop:bg-[rgba(8,18,14,0.68)] backdrop:backdrop-blur-[5px] max-[600px]:max-h-[calc(100dvh_-_20px)] max-[600px]:w-[calc(100vw_-_20px)]'

const modalSurfaceClass =
  'flex max-h-[min(860px,calc(100dvh_-_36px))] flex-col max-[600px]:max-h-[calc(100dvh_-_20px)]'

const modalCloseClass =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-circle bg-[rgba(14,31,26,0.07)] text-ink [transition:background-color_0.2s_ease,color_0.2s_ease,rotate_0.3s_var(--ease-snap),scale_0.3s_var(--ease-snap)] hover:rotate-90 hover:bg-ink hover:text-white active:rotate-90 active:scale-[0.94]'

const modalVisualClass =
  "relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[radial-gradient(rgba(14,31,26,0.08)_1px,transparent_1px)] bg-[length:18px_18px] p-[22px] after:pointer-events-none after:absolute after:top-[26px] after:left-[26px] after:size-14 after:rounded-tl-sm after:border-t-2 after:border-l-2 after:border-[rgba(14,31,26,0.18)] after:content-[''] max-[780px]:min-h-0 max-[780px]:px-4 max-[780px]:pt-[14px] max-[780px]:pb-[18px] max-[780px]:after:hidden max-[600px]:px-3 max-[600px]:pt-2 max-[600px]:pb-3"

const modalActionPrimaryClass = `${buttonClass({ variant: 'primary', size: 'modal' })} max-[600px]:w-full`
const modalActionGhostClass = `${buttonClass({ variant: 'ghost', size: 'modal' })} max-[600px]:w-full`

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
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-white/[0.82] py-3 pr-[14px] pl-[22px] max-[600px]:py-[9px] max-[600px]:pr-[10px] max-[600px]:pl-4">
            <p className="flex min-w-0 flex-wrap items-center gap-2 text-[0.75rem] leading-[1.2] font-bold tracking-[0.06em] text-ink-soft uppercase">
              <span className="inline-flex h-6 items-center rounded-pill bg-ink px-2 font-mono text-[0.68rem] leading-[1.2] font-semibold tracking-[0.02em] text-lime">
                {project.index}
              </span>
              <span>Studi kasus</span>
              <span
                className="text-ink-mute opacity-[0.55] max-[600px]:hidden"
                aria-hidden="true"
              >
                /
              </span>
              <span className="text-cobalt max-[600px]:hidden">
                {project.category}
              </span>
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

          <div className="grid min-h-0 grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] overflow-y-auto overscroll-contain max-[780px]:grid-cols-1 max-[780px]:auto-rows-max">
            <div
              className={modalVisualClass}
              style={{ backgroundColor: project.tint }}
            >
              <div className="aspect-[420/260] w-full max-w-[430px] max-[780px]:max-w-[360px]">
                <ProjectArt id={project.id} />
              </div>
            </div>

            <div className="bg-paper p-[clamp(24px,3.4vw,42px)] max-[600px]:px-5 max-[600px]:pt-[22px] max-[600px]:pb-[26px]">
              <p className="font-mono text-[0.7rem] leading-[1.5] font-semibold tracking-[0.07em] text-cobalt uppercase">
                {project.tagline}
              </p>
              <h2
                id="project-modal-title"
                className="mt-[10px] text-[clamp(2.15rem,4vw,3.2rem)] leading-[0.98] tracking-[-0.04em]"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-[0.9688rem] leading-[1.72] text-ink-soft">
                {project.overview}
              </p>

              <div className="mt-[26px]">
                <h3 className="font-body text-[0.75rem] leading-[1.3] font-bold tracking-[0.08em] text-ink-mute uppercase">
                  Fitur utama
                </h3>
                <ul className="mt-[14px] flex flex-col gap-[10px]">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-[10px] text-[0.9375rem] leading-[1.5] font-medium text-ink"
                    >
                      <span
                        className="mt-[0.5px] inline-flex size-[22px] shrink-0 items-center justify-center rounded-circle bg-cobalt-soft text-cobalt"
                        aria-hidden="true"
                      >
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-[26px] border-t border-line pt-5">
                <h3 className="font-body text-[0.75rem] leading-[1.3] font-bold tracking-[0.08em] text-ink-mute uppercase">
                  Teknologi
                </h3>
                <ul className="mt-3 flex flex-wrap gap-[7px]">
                  {project.stack.map((item) => (
                    <li className={tagClass} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-[10px] max-[600px]:flex-col">
                <a
                  className={modalActionPrimaryClass}
                  href="#kontak"
                  onClick={onClose}
                >
                  Diskusikan proyek serupa
                </a>
                <button
                  type="button"
                  className={modalActionGhostClass}
                  onClick={onClose}
                >
                  Kembali ke proyek
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
