import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import aryoPhoto from '../assets/aryo.png'
import { projects } from '../data/portfolio'
import type { ProjectId } from '../data/portfolio'
import { WorkbenchPreview } from './WorkbenchPreviews'
import { SparkMark } from './SparkMark'

const stackDotClass = ['bg-cobalt', 'bg-[#f2a93b]', 'bg-[#15a37b]'] as const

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
    <div className="relative isolate w-full overflow-hidden rounded-lg bg-[radial-gradient(circle_at_calc(100%_-_14px)_calc(100%_+_6px),transparent_0_129.5px,rgba(216,243,106,0.34)_129.5px_130.5px,rgba(216,243,106,0.06)_130.5px_164px,transparent_164px)] bg-cobalt px-[18px] pt-[18px] pb-4 text-white shadow-elev-2 before:pointer-events-none before:absolute before:inset-0 before:z-[-1] before:bg-[radial-gradient(rgba(255,255,255,0.24)_1.1px,transparent_1.1px)] before:bg-[length:18px_18px] before:opacity-55 before:content-[''] before:[mask-image:linear-gradient(135deg,#000_0%,transparent_48%)] max-[600px]:px-[14px] max-[600px]:pt-[15px] max-[600px]:pb-[14px]">
      <div className="relative z-[2] flex items-center justify-between gap-3 max-[600px]:px-[2px]">
        <div className="flex min-w-0 items-center gap-[10px]">
          <img
            className="size-[42px] shrink-0 rounded-circle bg-white object-cover shadow-[0_0_0_2px_rgba(255,255,255,0.78)] max-[600px]:size-[38px]"
            src={aryoPhoto}
            alt=""
            width={44}
            height={44}
          />
          <div>
            <p className="font-display text-[0.9375rem] leading-[1.2] font-bold tracking-[-0.01em] text-white max-[600px]:text-[0.875rem]">
              Aryo Putranto
            </p>
            <p className="mt-[2px] text-[0.72rem] leading-[1.3] font-medium text-[#dfe6ff] max-[600px]:text-[0.6875rem] max-[360px]:max-w-[130px] max-[360px]:overflow-hidden max-[360px]:text-ellipsis max-[360px]:whitespace-nowrap">
              Web &amp; Mobile Developer
            </p>
          </div>
        </div>
        <div
          className="inline-flex shrink-0 items-baseline rounded-pill border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.1)] px-[11px] py-[6px] font-mono text-[0.72rem] leading-none font-medium text-[#dfe6ff]"
          aria-hidden="true"
        >
          <span className="font-bold text-lime">{active.index}</span>
          <span className="mx-1 opacity-55">/</span>
          <span>04</span>
        </div>
      </div>

      <div className="relative z-[1] my-[2px] flex min-h-[468px] items-center justify-center max-[600px]:min-h-[440px]">
        <span
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-auto w-[min(342px,78%)] -translate-x-1/2 -translate-y-1/2 rounded-circle border border-[rgba(255,255,255,0.17)] bg-[rgba(255,255,255,0.035)] max-[600px]:w-[min(300px,84%)]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-auto w-[min(455px,96%)] -translate-x-1/2 -translate-y-1/2 rounded-circle border border-dashed border-[rgba(255,255,255,0.17)] opacity-75 max-[600px]:w-[min(404px,98%)]"
          aria-hidden="true"
        />
        <SparkMark className="pointer-events-none absolute top-[22px] right-[26px] z-0 size-[26px] rotate-12 text-lime max-[600px]:top-[18px] max-[600px]:right-[16px] max-[600px]:size-[22px]" />

        {projects.map((project) => (
          <div
            key={project.id}
            id={`wb-panel-${project.id}`}
            className="flex w-full min-w-0 animate-preview-in items-center justify-center rounded-[26px] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-[-6px]"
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
          <aside
            key={active.id}
            className="absolute right-0 bottom-[22px] z-[3] w-[138px] animate-preview-in rounded-[16px] bg-white px-3 py-[11px] text-ink shadow-[0_10px_24px_rgba(3,12,42,0.2)] [transform:rotate(2.5deg)] max-[1240px]:hidden"
            aria-hidden="true"
          >
            <p className="mb-[7px] text-[9px] leading-[1.2] font-bold tracking-[0.02em] text-ink-mute">
              Dibangun dengan
            </p>
            <ul className="flex flex-col gap-[5px]">
              {active.stack.map((item, index) => (
                <li
                  key={item}
                  className="flex items-center gap-[6px] text-[10.5px] leading-[1.25] font-bold"
                >
                  <span
                    className={`size-[7px] shrink-0 rounded-circle ${stackDotClass[index % 3]}`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      <div
        className="relative z-[3] grid grid-cols-4 gap-1 rounded-[18px] border border-[rgba(255,255,255,0.12)] bg-[rgba(9,22,96,0.28)] p-[5px] max-[600px]:grid-cols-2 max-[600px]:rounded-[17px]"
        role="tablist"
        aria-label="Pratinjau proyek"
      >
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
              className={`inline-flex min-h-[44px] items-center justify-center gap-[6px] rounded-[13px] px-[6px] font-body text-[0.8125rem] leading-none font-semibold whitespace-nowrap [transition:background-color_0.2s_ease,color_0.2s_ease,scale_0.2s_var(--ease-snap)] focus-visible:outline-white active:scale-[0.98] max-[600px]:min-h-[46px] max-[600px]:text-[0.8125rem] max-[360px]:text-[0.75rem] min-[961px]:max-[1160px]:gap-0 min-[961px]:max-[1160px]:px-[4px] min-[961px]:max-[1160px]:text-[0.75rem] ${
                selected
                  ? 'bg-lime text-ink'
                  : 'text-[#e9edff] hover:bg-[rgba(255,255,255,0.11)] hover:text-white'
              }`}
              aria-selected={selected}
              aria-controls={`wb-panel-${project.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(project.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span
                className={`font-mono text-[0.62rem] leading-none font-medium ${
                  selected ? 'opacity-[0.74]' : 'opacity-[0.62]'
                } min-[961px]:max-[1160px]:hidden`}
              >
                {project.index}
              </span>
              <span>{project.title}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
