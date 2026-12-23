import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { ProjectArt } from "./ProjectArt";
import { ProjectModal } from "./ProjectModal";
import { pixelLabel, tagClass } from "../lib/ui";

type Filter = "all" | "mobile" | "web";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
];

const filterBase = "inline-flex min-h-11 items-center rounded-sm border px-sm py-sm font-body text-label-md transition-colors duration-[180ms]";
const filterActive = "border-primary bg-surface text-primary";
const filterIdle = "border-border bg-surface-raised text-muted hover:border-primary hover:text-primary";

const cardClass =
  "group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface-raised transition-[translate,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-primary has-[button:focus-visible]:[outline:2px_solid_var(--color-primary)] has-[button:focus-visible]:outline-offset-4";

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const visible = projects.filter((project) => filter === "all" || project.track === filter);

  return (
    <section id="proyek" aria-labelledby="projects-title" className="mx-auto px-5 sm:px-lg py-2xl max-w-[1200px]">
      <div className="flex flex-col gap-md">
        <span className={pixelLabel}>FEATURED PROJECTS</span>
        <h2 id="projects-title" className="font-display text-display-lg-mobile text-text lg:text-display-lg text-balance">
          Studi Kasus
        </h2>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-md mt-xl pt-lg border-border border-t">
        <div role="group" aria-label="Filter proyek berdasarkan kategori" className="flex flex-wrap items-center gap-sm">
          {filters.map((item) => {
            const isActive = filter === item.id;
            return (
              <button key={item.id} type="button" aria-pressed={isActive} onClick={() => setFilter(item.id)} className={`${filterBase} ${isActive ? filterActive : filterIdle}`}>
                {item.label}
              </button>
            );
          })}
        </div>
        <span role="status" className="font-title text-pixel-label text-muted">
          Menampilkan {visible.length} proyek
        </span>
      </div>

      <div className="items-stretch gap-lg grid grid-cols-1 md:grid-cols-2 mt-lg">
        {visible.map((project) => (
          <article key={project.id} className={cardClass}>
            <div className="bg-bg border-border border-b aspect-[420/260] overflow-hidden">
              <ProjectArt id={project.id} />
            </div>

            <div className="flex flex-col flex-1 gap-md p-lg">
              <header className="flex flex-col gap-xs">
                <div className="flex justify-between items-center gap-sm">
                  <span className="font-title text-pixel-label text-primary">{project.category}</span>
                  <span className="shrink-0 whitespace-nowrap font-title text-pixel-label text-muted">{project.index}</span>
                </div>
                <h3 className="font-headline text-headline-md text-text">{project.title}</h3>
                <p className="font-body text-body-sm text-primary-soft">{project.tagline}</p>
                <p className="font-body text-body-sm text-muted text-pretty">{project.summary}</p>
              </header>

              <ul className="flex flex-wrap gap-sm mt-auto" aria-label={`Teknologi ${project.title}`}>
                {project.stack.map((item) => (
                  <li key={item} className={tagClass}>
                    {item}
                  </li>
                ))}
              </ul>

              <footer className="flex flex-wrap justify-between items-center gap-x-md gap-y-xs pt-md border-border border-t">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Lihat detail proyek ${project.title}`}
                  onClick={() => setActiveProject(project)}
                  className="inline-flex after:absolute after:inset-0 items-center gap-xs rounded-sm focus-visible:outline-none font-body text-body-sm text-primary whitespace-nowrap hover:text-primary-soft after:content-['']">
                  <span>Detail proyek</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span className="font-title text-pixel-label text-muted whitespace-nowrap">STUDI KASUS</span>
              </footer>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
