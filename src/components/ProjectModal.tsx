import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, Ref, UIEvent } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, CircleAlert, Lightbulb, Mail, Wrench, X } from "lucide-react";
import type { Project } from "../data/portfolio";
import { projectAssets } from "../lib/projectMedia";
import type { ProjectAsset, ProjectPreviewImage } from "../lib/projectMedia";
import { buttonClass, tagClass } from "../lib/ui";
import { GooglePlayIcon } from "./GooglePlayIcon";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const modalClass =
  "m-auto h-[min(820px,calc(100dvh_-_32px))] w-[min(1080px,calc(100vw_-_32px))] max-w-none overflow-hidden rounded-md border border-border bg-bg p-0 text-text open:animate-modal-in backdrop:animate-backdrop-in backdrop:bg-backdrop max-[600px]:h-[min(740px,calc(100dvh_-_20px))] max-[600px]:w-[calc(100vw_-_20px)]";

const modalCloseClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border bg-bg/85 text-text transition-colors duration-[180ms] hover:border-primary hover:text-primary";

type ProjectHeroProps = {
  project: Project;
  asset: ProjectAsset;
  artRef: Ref<HTMLDivElement>;
};

function ProjectHero({ project, asset, artRef }: ProjectHeroProps) {
  return (
    <section className="relative h-[252px] overflow-hidden sm:h-[320px]" aria-labelledby="project-modal-title">
      <div ref={artRef} className="project-hero-art absolute inset-0" aria-hidden="true">
        {asset.kind === "screenshot" ? (
          <img
            src={asset.src}
            alt=""
            decoding="async"
            draggable={false}
            className="object-cover object-[50%_32%] w-full h-full"
          />
        ) : (
          <div className="project-art-grid relative flex justify-center items-center w-full h-full pb-12 sm:pb-8">
            <span className="absolute left-[12%] top-[17%] bg-secondary size-2.5" />
            <span className="absolute bottom-[16%] left-[18%] bg-primary size-3 opacity-60" />
            <span className="absolute right-[12%] top-[18%] flex justify-center items-center size-7">
              <span className="absolute inset-x-0 bg-highlight h-1 opacity-70" />
              <span className="absolute inset-y-0 bg-highlight w-1 opacity-70" />
            </span>

            <div
              className={`relative flex justify-center items-center bg-[#fffdf8] border border-border rounded-[22%] w-[clamp(132px,24vw,224px)] aspect-square overflow-hidden shadow-[8px_8px_0_0_var(--art-border)] ${asset.logoPadding ?? ""}`}>
              <img
                src={asset.src}
                alt=""
                decoding="async"
                draggable={false}
                className="object-contain w-full h-full mix-blend-multiply"
              />
            </div>
          </div>
        )}
      </div>

      <div className="project-hero-scrim absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[920px] px-5 pb-lg sm:px-xl sm:pb-xl">
        <span
          className={`inline-flex items-center rounded-full px-md py-xs font-title text-pixel-label text-on-primary ${project.track === "mobile" ? "bg-primary" : "bg-secondary"}`}>
          {project.category}
        </span>
        <h2 id="project-modal-title" className="mt-sm font-display text-headline-lg text-text sm:text-display-lg text-balance">
          {project.title}
        </h2>
      </div>
    </section>
  );
}

const carouselButtonClass =
  "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/95 text-text shadow-[3px_3px_0_0_var(--art-border)] transition-[border-color,color,opacity] duration-[180ms] hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border disabled:hover:text-text";

function ScreenshotCarousel({ project, images }: { project: Project; images: ProjectPreviewImage[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  const updateActive = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const viewport = scroller.getBoundingClientRect();
    const viewportCenter = viewport.left + viewport.width / 2;
    const slides = Array.from(scroller.querySelectorAll<HTMLElement>("[data-slide]"));
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    setActive((current) => (current === closest ? current : closest));
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const syncOverflow = () => {
      const overflowing = scroller.scrollWidth - scroller.clientWidth > 2;
      setScrollable(overflowing);
      if (overflowing) updateActive();
      else setActive(0);
    };

    syncOverflow();
    const observer = new ResizeObserver(syncOverflow);
    observer.observe(scroller);
    return () => observer.disconnect();
  }, [updateActive]);

  const goTo = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const slide = scroller.querySelector<HTMLElement>(`[data-slide="${index}"]`);
    if (!slide) return;

    const viewport = scroller.getBoundingClientRect();
    const rect = slide.getBoundingClientRect();
    const left = scroller.scrollLeft + rect.left - viewport.left - (scroller.clientWidth - rect.width) / 2;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
    setActive(index);
  };

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        onScroll={updateActive}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`Pratinjau layar ${project.title}`}
        className="overflow-x-auto overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-md w-max mx-auto px-4 py-xl sm:px-xl">
          {images.map((image, index) => (
            <div
              key={image.src}
              data-slide={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} dari ${images.length}`}
              className="shrink-0 snap-center">
              <div className="rounded-[32px] bg-surface p-2 border-2 border-border shadow-[8px_8px_0_0_var(--art-border)] w-[176px] sm:w-[196px]">
                <div className="relative bg-[#fffdf8] border border-border rounded-[23px] aspect-[9/20] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    decoding="async"
                    draggable={false}
                    className="object-cover object-top w-full h-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Layar {active + 1} dari {images.length}
      </p>

      {scrollable && (
        <>
          <button
            type="button"
            className={`${carouselButtonClass} left-2 sm:left-4`}
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label={`Tangkapan layar sebelumnya ${project.title}`}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${carouselButtonClass} right-2 sm:right-4`}
            onClick={() => goTo(active + 1)}
            disabled={active === images.length - 1}
            aria-label={`Tangkapan layar berikutnya ${project.title}`}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

function ProjectPreview({ project, asset }: { project: Project; asset: ProjectAsset }) {
  const previews = asset.previews && asset.previews.length > 1 ? asset.previews : null;

  return (
    <section className="mt-xl" aria-labelledby="project-preview-title">
      <h3 id="project-preview-title" className="font-headline text-headline-md text-text">
        Preview
      </h3>

      <figure className="project-art-grid relative mt-md overflow-hidden rounded-md border border-border">
        {previews ? (
          <ScreenshotCarousel project={project} images={previews} />
        ) : (
          <div className="flex justify-center items-center px-lg py-xl sm:px-xl">
            {asset.kind === "screenshot" ? (
              <div className="relative w-full max-w-[760px] overflow-hidden rounded-md border border-border bg-surface shadow-[8px_8px_0_0_var(--art-border)]">
                <div className="flex items-center gap-sm bg-surface px-md border-border border-b h-10" aria-hidden="true">
                  <span className="bg-primary rounded-full size-2" />
                  <span className="bg-highlight rounded-full size-2" />
                  <span className="bg-secondary rounded-full size-2" />
                  <span className="flex flex-1 justify-center items-center bg-bg mt-0 ml-sm px-md border border-border rounded-sm min-w-0 h-6 font-body text-body-sm text-muted truncate">
                    {project.title}
                  </span>
                  <span className="w-10 shrink-0" />
                </div>
                <img
                  src={asset.src}
                  alt={`Tangkapan layar halaman login ${project.title}`}
                  decoding="async"
                  draggable={false}
                  className="block bg-[#f6f9ff] object-cover object-center w-full aspect-[16/10]"
                />
              </div>
            ) : (
              <div className="relative rounded-[36px] bg-surface p-2.5 border-2 border-border shadow-[8px_8px_0_0_var(--art-border)]">
                <div className="relative flex justify-center items-center bg-[#fffdf8] p-lg border border-border rounded-[27px] w-[184px] sm:w-[204px] aspect-[9/17] overflow-hidden">
                  <span className="absolute top-2.5 left-1/2 bg-surface border border-border rounded-full w-16 h-4 -translate-x-1/2" aria-hidden="true" />
                  <img
                    src={asset.src}
                    alt={`Logo ${project.title} pada pratinjau layar aplikasi`}
                    decoding="async"
                    draggable={false}
                    className={`object-contain w-[72%] max-h-[42%] mix-blend-multiply ${asset.logoPadding ?? ""}`}
                  />
                  <span className="absolute bottom-2 left-1/2 bg-border rounded-full w-12 h-1 opacity-70 -translate-x-1/2" aria-hidden="true" />
                </div>
              </div>
            )}
          </div>
        )}
      </figure>
    </section>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      if (heroArtRef.current) heroArtRef.current.style.setProperty("--project-hero-scale", "1");
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const art = heroArtRef.current;
    if (!art) return;

    const progress = Math.min(1, Math.max(0, event.currentTarget.scrollTop / 280));
    art.style.setProperty("--project-hero-scale", (1 + progress * 0.18).toFixed(3));
  };

  const asset = project ? projectAssets[project.id] : undefined;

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
      {project && asset && (
        <div className="relative flex flex-col h-full overflow-hidden bg-bg">
          <button
            type="button"
            className={`${modalCloseClass} absolute right-3 top-3 z-30 sm:right-md sm:top-md`}
            onClick={onClose}
            aria-label="Tutup studi kasus">
            <X size={20} aria-hidden="true" />
          </button>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            <ProjectHero project={project} asset={asset} artRef={heroArtRef} />

            <div className="mx-auto w-full max-w-[920px] px-5 sm:px-xl pb-2xl">
              <div className="flex flex-wrap justify-between items-center gap-sm mt-lg">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 items-center gap-sm font-body text-body-sm text-muted transition-colors duration-[180ms] hover:text-primary">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Semua proyek
                </button>
                {project.playStoreUrl && (
                  <a
                    className={buttonClass({ variant: "secondary", size: "modal" })}
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buka ${project.title} di Google Play Store`}>
                    <GooglePlayIcon size={16} />
                    Lihat di Play Store
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="max-w-[70ch]">
                <p className="font-title text-pixel-label text-primary">{project.tagline}</p>
                <p className="mt-sm font-body text-body-md text-text/90">{project.overview}</p>
              </div>

              <ProjectPreview project={project} asset={asset} />

              <div className="gap-md grid grid-cols-1 sm:grid-cols-2 mt-xl text-left">
                <div className="bg-surface p-md border border-border rounded-sm">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span className="inline-flex justify-center items-center bg-primary/15 rounded-sm size-6 text-primary shrink-0" aria-hidden="true">
                      <CircleAlert size={14} strokeWidth={2.4} />
                    </span>
                    Masalah
                  </p>
                  <p className="mt-sm font-body text-body-sm text-text/80 text-pretty">{project.problem}</p>
                </div>
                <div className="bg-surface p-md border border-border rounded-sm">
                  <p className="flex items-center gap-sm font-title text-pixel-label text-text">
                    <span className="inline-flex justify-center items-center bg-highlight/15 rounded-sm size-6 text-highlight shrink-0" aria-hidden="true">
                      <Lightbulb size={14} strokeWidth={2.4} />
                    </span>
                    Solusi
                  </p>
                  <p className="mt-sm font-body text-body-sm text-text/80 text-pretty">{project.solution}</p>
                </div>
              </div>

              <div className="mt-xl">
                <p className="inline-flex items-center gap-sm font-headline text-headline-md text-text">
                  <Wrench size={16} className="text-primary" aria-hidden="true" />
                  Technologies
                </p>
                <ul className="flex flex-wrap gap-sm mt-md" aria-label={`Teknologi ${project.title}`}>
                  {project.stack.map((item) => (
                    <li key={item} className={tagClass}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex sm:flex-row flex-col sm:justify-between items-start sm:items-center gap-md bg-surface mt-xl p-lg border border-primary/40 rounded-md text-left">
                <div className="flex flex-col gap-xs">
                  <p className="font-headline text-headline-md text-text">Tertarik dengan proyek serupa?</p>
                  <p className="font-body text-body-sm text-muted">Mari diskusikan ide Anda.</p>
                </div>
                <a
                  className={`${buttonClass({ variant: "primary", size: "modal" })} w-full sm:w-auto shrink-0`}
                  href="#kontak"
                  onClick={onClose}>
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
