import type { ProjectId } from "../data/portfolio";
import { projectAssets } from "../lib/projectMedia";
import { ProjectArt } from "./ProjectArt";

export function ProjectCover({ id }: { id: ProjectId }) {
  const asset = projectAssets[id];

  if (!asset) return <ProjectArt id={id} />;

  if (asset.kind === "screenshot") {
    return (
      <div className="project-art-grid relative flex items-center justify-center h-full w-full overflow-hidden" aria-hidden="true">
        <span className="absolute left-[3%] top-[14%] bg-secondary size-2" />
        <span className="absolute bottom-[12%] left-[3%] bg-primary size-2.5 opacity-60" />
        <span className="absolute right-[1.5%] top-[14%] flex justify-center items-center size-6">
          <span className="absolute inset-x-0 bg-highlight h-1 opacity-70" />
          <span className="absolute inset-y-0 bg-highlight w-1 opacity-70" />
        </span>

        <div className="relative bg-[#f6f9ff] border border-border rounded-sm w-[80%] max-w-[336px] aspect-[16/10] overflow-hidden shadow-[6px_6px_0_0_var(--art-border)] transition-transform duration-200 ease-out group-hover:scale-[1.03]">
          <img
            src={asset.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="object-cover object-center w-full h-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="project-art-grid relative flex items-center justify-center h-full w-full overflow-hidden" aria-hidden="true">
      <span className="absolute left-[12%] top-[17%] bg-secondary size-2" />
      <span className="absolute bottom-[16%] left-[18%] bg-primary size-2.5 opacity-60" />
      <span className="absolute right-[12%] top-[18%] flex justify-center items-center size-6">
        <span className="absolute inset-x-0 bg-highlight h-1 opacity-70" />
        <span className="absolute inset-y-0 bg-highlight w-1 opacity-70" />
      </span>

      <div
        className={`relative flex justify-center items-center bg-[#fffdf8] border border-border rounded-[22%] w-[42%] min-w-[104px] max-w-[168px] aspect-square overflow-hidden shadow-[6px_6px_0_0_var(--art-border)] transition-transform duration-200 ease-out group-hover:scale-[1.03] ${asset.logoPadding ?? ""}`}>
        <img
          src={asset.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="object-contain w-full h-full mix-blend-multiply"
        />
      </div>
    </div>
  );
}
