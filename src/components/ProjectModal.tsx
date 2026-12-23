import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { CircleAlert, Lightbulb, Mail, Wrench, X } from "lucide-react";
import type { Project } from "../data/portfolio";
import { ProjectArt } from "./ProjectArt";
import { buttonClass, tagClass } from "../lib/ui";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const modalClass =
  "m-auto h-[min(720px,calc(100dvh_-_32px))] w-[min(1040px,calc(100vw_-_32px))] max-w-none overflow-hidden rounded-md border border-border bg-bg p-0 text-text open:animate-modal-in backdrop:animate-backdrop-in backdrop:bg-[rgba(4,10,9,0.82)] max-[600px]:h-[min(680px,calc(100dvh_-_20px))] max-[600px]:w-[calc(100vw_-_20px)]";

const modalCloseClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border bg-bg/85 text-text transition-colors duration-[180ms] hover:border-primary hover:text-primary";

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={modalClass}
      aria-labelledby={project ? "project-modal-title" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}>
      {project && (
        <div className="relative flex flex-col h-full overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <ProjectArt id={project.id} />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,21,20,0.35)_0%,rgba(11,21,20,0.55)_38%,rgba(11,21,20,0.92)_100%)] pointer-events-none" aria-hidden="true" />
          <div className="max-[780px]:hidden absolute inset-0 bg-[linear-gradient(90deg,rgba(11,21,20,0.78)_0%,rgba(11,21,20,0.3)_55%,rgba(11,21,20,0)_100%)] pointer-events-none" aria-hidden="true" />

          <div className="relative flex flex-col flex-1 justify-between gap-xl p-lg sm:p-xl min-h-0 overflow-y-auto overscroll-contain">
            <header className="flex justify-end items-center gap-md">
              <button type="button" className={modalCloseClass} onClick={onClose} aria-label="Tutup studi kasus">
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="mx-auto w-full max-w-[700px] text-center">
              <h2 id="project-modal-title" className="mt-sm font-display text-headline-lg text-text lg:text-display-lg text-balance">
                {project.title}
              </h2>
              <p className="font-title text-pixel-label text-primary">{project.tagline}</p>
              <p className="mx-auto mt-md max-w-[58ch] font-body text-body-md text-text/90 text-justify">{project.overview}</p>

              <div className="gap-md grid grid-cols-2 max-[600px]:grid-cols-1 mt-lg text-left">
                <div className="bg-bg/80 p-md border border-border rounded-sm">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span className="inline-flex justify-center items-center bg-primary/15 rounded-sm size-6 text-primary shrink-0" aria-hidden="true">
                      <CircleAlert size={14} strokeWidth={2.4} />
                    </span>
                    Masalah
                  </p>
                  <p className="mt-sm font-body text-body-sm text-text/80 text-pretty">{project.problem}</p>
                </div>
                <div className="bg-bg/80 p-md border border-border rounded-sm">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span className="inline-flex justify-center items-center bg-highlight/15 rounded-sm size-6 text-highlight shrink-0" aria-hidden="true">
                      <Lightbulb size={14} strokeWidth={2.4} />
                    </span>
                    Solusi
                  </p>
                  <p className="mt-sm font-body text-body-sm text-text/80 text-pretty">{project.solution}</p>
                </div>
              </div>

              <div className="flex flex-col items-center mt-lg">
                <p className="inline-flex items-center gap-sm font-headline text-headline-md text-text">
                  <Wrench size={16} className="text-primary" aria-hidden="true" />
                  Technologies
                </p>
                <ul className="flex flex-wrap justify-center gap-sm mt-md" aria-label={`Teknologi ${project.title}`}>
                  {project.stack.map((item) => (
                    <li key={item} className={tagClass}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex sm:flex-row flex-col sm:justify-between items-start sm:items-center gap-md bg-bg/80 mt-xl p-lg border border-primary/40 rounded-md text-left">
                <div className="flex flex-col gap-xs">
                  <p className="font-headline text-headline-md text-text">Tertarik dengan proyek serupa?</p>
                  <p className="font-body text-body-sm text-muted">Mari diskusikan ide Anda.</p>
                </div>
                <a className={`${buttonClass({ variant: "primary", size: "modal" })} w-full sm:w-auto shrink-0`} href="#kontak" onClick={onClose}>
                  <Mail size={17} aria-hidden="true" />
                  Diskusi via Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
