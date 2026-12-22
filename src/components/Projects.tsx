import { useState } from 'react'
import type { CSSProperties } from 'react'
import { projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { ProjectArt } from './ProjectArt'
import { ProjectModal } from './ProjectModal'
import '../styles/projects.css'

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="proyek" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 id="projects-title" className="section-head__title">
              Empat proyek, satu cara kerja:{' '}
              <span className="dot-cobalt">selesaikan masalah.</span>
            </h2>
          </div>
          <p className="section-head__lead">
            Dari pengingat minum obat hingga operasional laundry, setiap
            proyek berangkat dari kebutuhan nyata dan dirancang agar mudah
            dipakai sehari-hari.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="project-card"
              style={
                {
                  '--tint': project.tint,
                  '--stagger': `${index * 70}ms`,
                } as CSSProperties
              }
            >
              <div className="project-card__art">
                <ProjectArt id={project.id} />
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__index">{project.index}</span>
                  <span className="project-card__category">{project.category}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__tagline">{project.tagline}</p>
                <p className="project-card__summary">{project.summary}</p>

                <ul
                  className="project-card__stack"
                  aria-label={`Teknologi ${project.title}`}
                >
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="project-card__trigger"
                  aria-haspopup="dialog"
                  aria-label={`Lihat studi kasus ${project.title}`}
                  onClick={() => setActiveProject(project)}
                >
                  <span>Lihat studi kasus</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
