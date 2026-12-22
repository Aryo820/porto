import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { Check, X } from 'lucide-react'
import type { Project } from '../data/portfolio'
import { ProjectArt } from './ProjectArt'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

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
      className="project-modal"
      aria-labelledby={project ? 'project-modal-title' : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
    >
      {project && (
        <div className="project-modal__surface">
          <header className="project-modal__bar">
            <p className="project-modal__bar-label">
              <span className="project-modal__bar-index">{project.index}</span>
              <span>Studi kasus</span>
              <span className="project-modal__bar-sep" aria-hidden="true">
                /
              </span>
              <span className="project-modal__bar-category">{project.category}</span>
            </p>
            <button
              type="button"
              className="project-modal__close"
              onClick={onClose}
              aria-label="Tutup studi kasus"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="project-modal__body">
            <div
              className="project-modal__visual"
              style={{ backgroundColor: project.tint }}
            >
              <ProjectArt id={project.id} />
            </div>

            <div className="project-modal__content">
              <p className="project-modal__eyebrow">{project.tagline}</p>
              <h2 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h2>
              <p className="project-modal__overview">{project.overview}</p>

              <div className="project-modal__section">
                <h3 className="project-modal__subtitle">Fitur utama</h3>
                <ul className="project-modal__features">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <span className="project-modal__check" aria-hidden="true">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__meta">
                <h3 className="project-modal__subtitle">Teknologi</h3>
                <ul className="project-modal__stack">
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__actions">
                <a
                  className="btn btn--primary"
                  href="#kontak"
                  onClick={onClose}
                >
                  Diskusikan proyek serupa
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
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
