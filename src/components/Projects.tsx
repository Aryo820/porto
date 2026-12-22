import { useState } from 'react'
import type { CSSProperties } from 'react'
import { projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { ProjectArt } from './ProjectArt'
import { ProjectModal } from './ProjectModal'
import {
  container,
  section,
  sectionHead,
  sectionHeadLead,
  sectionHeadTitle,
  tagClass,
} from '../lib/ui'

const projectsSectionClass = `${section} bg-paper before:absolute before:top-0 before:left-1/2 before:h-px before:w-[min(calc(100%_-_2_*_var(--spacing-gutter)),1200px)] before:-translate-x-1/2 before:bg-line-strong before:content-['']`

const projectsGridClass =
  'grid grid-cols-2 gap-[clamp(20px,2.6vw,32px)] max-[780px]:grid-cols-1'

const projectCardClass =
  'group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-elev-1 [transition:translate_0.35s_var(--ease-snap),box-shadow_0.35s_var(--ease-snap),border-color_0.25s_ease] hover:-translate-y-1.5 hover:border-[rgba(14,31,26,0.18)] hover:shadow-elev-2 has-[button:focus-visible]:[outline:3px_solid_var(--color-cobalt)] has-[button:focus-visible]:outline-offset-[4px]'

const projectArtWrapClass =
  "pointer-events-none relative h-[clamp(214px,21vw,256px)] shrink-0 overflow-hidden [background-color:var(--tint)] bg-[radial-gradient(rgba(14,31,26,0.08)_1px,transparent_1px)] bg-[length:18px_18px] after:pointer-events-none after:absolute after:inset-0 after:border-b after:border-[rgba(14,31,26,0.06)] after:shadow-[inset_0_-28px_40px_-26px_rgba(14,31,26,0.12)] after:content-[''] max-[900px]:h-[230px] max-[780px]:h-[clamp(220px,52vw,280px)]"

const projectTriggerClass =
  "mt-[22px] flex min-h-14 w-full cursor-pointer items-center border-t border-line pt-[18px] text-left font-body text-[0.9375rem] leading-[1.2] font-bold text-ink [transition:color_0.2s_ease] group-hover:text-cobalt focus-visible:outline-none after:absolute after:inset-0 after:content-['']"

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section
      id="proyek"
      className={projectsSectionClass}
      aria-labelledby="projects-title"
    >
      <div className={container}>
        <div className={sectionHead}>
          <div>
            <h2 id="projects-title" className={sectionHeadTitle}>
              Empat proyek, satu cara kerja:{' '}
              <span className="text-cobalt">selesaikan masalah.</span>
            </h2>
          </div>
          <p className={sectionHeadLead}>
            Dari pengingat minum obat hingga operasional laundry, setiap
            proyek berangkat dari kebutuhan nyata dan dirancang agar mudah
            dipakai sehari-hari.
          </p>
        </div>

        <div className={projectsGridClass}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={projectCardClass}
              style={
                {
                  '--tint': project.tint,
                  '--stagger': `${index * 70}ms`,
                } as CSSProperties
              }
            >
              <div className={projectArtWrapClass}>
                <ProjectArt id={project.id} />
              </div>

              <div className="flex flex-1 flex-col p-[clamp(22px,2.5vw,30px)]">
                <div className="flex items-center gap-[10px]">
                  <span className="inline-flex h-[26px] min-w-[34px] items-center justify-center rounded-pill bg-ink px-2 font-mono text-[0.7rem] leading-none font-semibold tracking-[0.02em] text-lime">
                    {project.index}
                  </span>
                  <span className="text-[0.75rem] leading-[1.2] font-bold tracking-[0.06em] text-ink-mute uppercase">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-[clamp(1.75rem,2.5vw,2.15rem)] leading-none tracking-[-0.035em]">
                  {project.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.4] font-bold text-cobalt">
                  {project.tagline}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-[1.68] text-ink-soft">
                  {project.summary}
                </p>

                <ul
                  className="mt-[18px] flex flex-wrap gap-[7px]"
                  aria-label={`Teknologi ${project.title}`}
                >
                  {project.stack.map((item) => (
                    <li className={tagClass} key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={projectTriggerClass}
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
