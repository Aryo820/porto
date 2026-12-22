import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import aryoPhoto from '../assets/aryo.png'
import { projects } from '../data/portfolio'
import type { ProjectId } from '../data/portfolio'
import { WorkbenchPreview } from './WorkbenchPreviews'
import { SparkMark } from './SparkMark'
import '../styles/workbench.css'

export function Workbench() {
  const [activeId, setActiveId] = useState<ProjectId>('jagadosis')
  const tabRefs = useRef<Record<ProjectId, HTMLButtonElement | null>>({
    jagadosis: null,
    examseal: null,
    attendio: null,
    weblaundry: null,
  })

  const active = projects.find((project) => project.id === activeId) ?? projects[0]

  const focusTab = (index: number) => {
    const next = projects[index]
    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        focusTab((index + 1) % projects.length)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        focusTab((index - 1 + projects.length) % projects.length)
        break
      case 'Home':
        event.preventDefault()
        focusTab(0)
        break
      case 'End':
        event.preventDefault()
        focusTab(projects.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div className="workbench">
      <div className="wb-head">
        <div className="wb-profile">
          <img
            className="wb-profile__photo"
            src={aryoPhoto}
            alt=""
            width={44}
            height={44}
          />
          <div>
            <p className="wb-profile__name">Aryo Putranto</p>
            <p className="wb-profile__role">Web &amp; Mobile Developer</p>
          </div>
        </div>
        <div className="wb-counter" aria-hidden="true">
          <span>{active.index}</span>
          <span className="wb-counter__sep">/</span>
          <span>04</span>
        </div>
      </div>

      <div className="wb-stage">
        <span className="wb-orbit wb-orbit--one" aria-hidden="true" />
        <span className="wb-orbit wb-orbit--two" aria-hidden="true" />
        <SparkMark className="wb-spark" />

        {projects.map((project) => (
          <div
            key={project.id}
            id={`wb-panel-${project.id}`}
            className="wb-panel"
            role="tabpanel"
            aria-labelledby={`wb-tab-${project.id}`}
            hidden={project.id !== activeId}
            tabIndex={0}
          >
            <p className="sr-only">
              Pratinjau ilustrasi antarmuka {project.title}: {project.tagline}.
              Teknologi: {project.stack.join(', ')}.
            </p>
            <WorkbenchPreview id={project.id} />
          </div>
        ))}

        {active.frame === 'phone' && (
          <aside key={active.id} className="wb-stack" aria-hidden="true">
            <p className="wb-stack__label">Dibangun dengan</p>
            <ul className="wb-stack__list">
              {active.stack.map((item, index) => (
                <li key={item}>
                  <span
                    className={`wb-stack__dot wb-stack__dot--${(index % 3) + 1}`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <div className="wb-tabs" role="tablist" aria-label="Pratinjau proyek">
        {projects.map((project, index) => {
          const selected = project.id === activeId
          return (
            <button
              key={project.id}
              ref={(node) => {
                tabRefs.current[project.id] = node
              }}
              type="button"
              role="tab"
              id={`wb-tab-${project.id}`}
              className="wb-tab"
              aria-selected={selected}
              aria-controls={`wb-panel-${project.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(project.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="wb-tab__index">{project.index}</span>
              <span>{project.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
