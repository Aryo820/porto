import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { ProjectCover } from "./ProjectCover";
import { ProjectModal } from "./ProjectModal";
import { GooglePlayIcon } from "./GooglePlayIcon";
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
  "group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface-raised transition-[translate,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_18px_36px_-18px_var(--color-primary)] has-[button:focus-visible]:[outline:2px_solid_var(--color-primary)] has-[button:focus-visible]:outline-offset-4 has-[a:focus-visible]:[outline:2px_solid_var(--color-primary)] has-[a:focus-visible]:outline-offset-4";

const cardIconLinkClass =
  "relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-[180ms] hover:border-primary hover:text-primary focus-visible:outline-none";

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
      </div>

      <div className="items-stretch gap-xl grid grid-cols-1 md:grid-cols-2 mt-xl">
        {visible.map((project) => (
          <article key={project.id} className={cardClass}>
            <div className="relative flex justify-center items-center bg-bg p-lg border-border border-b aspect-[4/3] overflow-hidden">
              <div className="border border-border rounded-sm w-full aspect-[420/260] overflow-hidden">
                <div className="w-full h-full transition-[filter,opacity,scale] duration-300 ease-out group-hover:scale-[1.04] group-hover:opacity-60 group-hover:blur-[7px] group-focus-within:scale-[1.04] group-focus-within:opacity-60 group-focus-within:blur-[7px]">
                  <ProjectCover id={project.id} />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex justify-center items-center opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="inline-flex justify-center items-center gap-sm bg-primary shadow-[4px_4px_0_0_var(--art-border)] px-lg rounded-full min-h-11 py-3 font-body text-label-lg text-on-primary translate-y-1 scale-95 transition-[translate,scale] duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-focus-within:translate-y-0 group-focus-within:scale-100">
                  Lihat Detail
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="flex flex-col flex-1 gap-md p-lg sm:p-xl">
              <div className="flex justify-between items-center gap-sm">
                <span className={`inline-flex items-center rounded-full px-md py-xs font-title text-pixel-label text-on-primary ${project.track === "mobile" ? "bg-primary" : "bg-secondary"}`}>{project.category}</span>
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buka ${project.title} di Google Play Store`}
                    title="Lihat di Google Play Store"
                    className={cardIconLinkClass}>
                    <GooglePlayIcon size={18} />
                  </a>
                )}
              </div>

              <header className="flex flex-col gap-xs">
                <h3 className="font-headline text-headline-md text-text transition-colors duration-[180ms] group-hover:text-primary group-focus-within:text-primary">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Lihat detail proyek ${project.title}`}
                    onClick={() => setActiveProject(project)}
                    className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                    {project.title}
                  </button>
                </h3>
                <p className="font-body text-body-sm text-muted line-clamp-2 text-pretty">{project.summary}</p>
              </header>

              <ul className="flex flex-wrap gap-sm mt-auto pt-sm" aria-label={`Teknologi ${project.title}`}>
                {project.stack.map((item) => (
                  <li key={item} className={tagClass}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
