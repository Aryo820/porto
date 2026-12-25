import { ArrowDown } from "lucide-react";
import heroWorkspace from "../assets/hero-workspace.jpg";
import heroWorkspaceLight from "../assets/wok-lightmode.jpeg";
import { techRail } from "../data/portfolio";
import type { Theme } from "../lib/theme";
import { buttonClass, container } from "../lib/ui";

export function Hero({ theme }: { theme: Theme }) {
  const isLight = theme === "light";

  return (
    <section id="beranda" aria-labelledby="hero-title" className={`${container} pt-2xl pb-2xl lg:pt-3xl`}>
      <div className="items-center gap-2xl grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-lg lg:col-span-7">
          <span className="inline-flex items-center gap-sm bg-surface px-md py-xs border border-primary rounded-sm text-primary">
            <span className="inline-block bg-primary size-2 animate-pixel-blink" aria-hidden="true" />
            <span className="font-title text-pixel-label">Always learning, always building.</span>
          </span>

          <h1 id="hero-title" className="font-display text-display-lg-mobile text-text lg:text-display-lg text-balance">
            Dari masalah nyata, jadi <span className="text-primary">aplikasi yang berguna.</span>
          </h1>

          <p className="max-w-[36rem] font-body text-body-lg text-muted text-pretty">
            Lulusan S1 Sistem Informasi yang mengembangkan aplikasi web dan mobile dengan Flutter, Firebase, PHP, dan MySQL. Saya suka mengubah alur yang rumit menjadi antarmuka yang jelas dan berguna.
          </p>

          <div className="flex flex-wrap max-[380px]:[&>a]:flex-1 items-center gap-md pt-xs max-[380px]:w-full">
            <a className={buttonClass({ variant: "primary" })} href="#proyek">
              Lihat proyek
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className={buttonClass({ variant: "secondary" })} href="#tentang">
              Tentang saya
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-sm pt-sm" aria-label="Teknologi utama">
            {techRail.map((tool) => (
              <li key={tool} className="inline-flex items-center bg-surface px-md py-xs border border-border rounded-sm font-title text-pixel-label text-muted">
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative bg-surface p-sm border border-border rounded-md">
            <span className="-top-0.5 -left-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-top-0.5 -right-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-bottom-0.5 -left-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <span className="-right-0.5 -bottom-0.5 absolute bg-primary size-2" aria-hidden="true" />
            <div className="bg-bg border border-border rounded-sm overflow-hidden">
              <img
                src={isLight ? heroWorkspaceLight : heroWorkspace}
                alt={
                  isLight
                    ? "Ilustrasi pixel-art meja kerja developer di siang hari: avatar di depan monitor menyala, lampu meja, tanaman, rak, dan jendela dengan langit biru."
                    : "Ilustrasi pixel-art meja kerja developer di malam hari: avatar di depan monitor menyala, lampu meja, tanaman, rak, dan jendela malam."
                }
                width={1200}
                height={896}
                fetchPriority="high"
                className="block w-full object-cover aspect-[4/3]"
              />
            </div>
            <div className="flex justify-between items-center px-sm pt-sm pb-xs"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
