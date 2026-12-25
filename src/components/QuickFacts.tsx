import { heroStats } from '../data/portfolio'

function ProjectsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="16" height="14" stroke="var(--color-primary)" strokeWidth="1.5" />
      <rect x="5" y="6" width="4" height="4" fill="var(--color-primary)" />
      <rect x="11" y="6" width="4" height="2" fill="var(--color-secondary)" />
      <rect x="11" y="10" width="4" height="2" fill="var(--color-muted)" />
    </svg>
  )
}

function LearningIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2L12 7H17L13 10.5L14.5 16L10 12.8L5.5 16L7 10.5L3 7H8L10 2Z"
        stroke="var(--color-highlight)"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

const icons = [ProjectsIcon, LearningIcon]

export function QuickFacts() {
  return (
    <section
      aria-label="Fakta singkat"
      className="mx-auto max-w-[1200px] px-5 pb-2xl sm:px-lg"
    >
      <dl className="grid grid-cols-1 divide-y divide-border rounded-md border border-border bg-surface md:grid-cols-2 md:divide-x md:divide-y-0">
        {heroStats.map((stat, index) => {
          const Icon = icons[index]
          return (
            <div
              key={stat.title}
              className="flex items-center gap-md p-lg"
            >
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border bg-surface-raised"
                aria-hidden="true"
              >
                <Icon />
              </span>
              <div className="flex flex-col gap-xs">
                <dt className="font-title text-pixel-title text-text">
                  {stat.title}
                </dt>
                <dd className="font-title text-pixel-label text-muted">
                  {stat.label}
                </dd>
              </div>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
