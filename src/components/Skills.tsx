import { useState } from "react";
import { skillGroups } from "../data/portfolio";
import type { SkillAccent, SkillGroup, SkillItem } from "../data/portfolio";
import { container, pixelLabel } from "../lib/ui";

type SelectedSkill = {
  group: SkillGroup;
  item: SkillItem;
};

const accentStyles: Record<SkillAccent, { dot: string; label: string; selected: string; hover: string }> = {
  primary: {
    dot: "bg-primary",
    label: "text-primary",
    selected: "border-primary bg-primary/10 text-primary",
    hover: "hover:border-primary hover:text-primary",
  },
  secondary: {
    dot: "bg-secondary",
    label: "text-secondary",
    selected: "border-secondary bg-secondary/10 text-secondary",
    hover: "hover:border-secondary hover:text-secondary",
  },
  highlight: {
    dot: "bg-highlight",
    label: "text-highlight",
    selected: "border-highlight bg-highlight/10 text-highlight",
    hover: "hover:border-highlight hover:text-highlight",
  },
};

export function Skills() {
  const [selected, setSelected] = useState<SelectedSkill | null>(null);

  return (
    <section id="keahlian" aria-labelledby="skills-title" className={`${container} py-2xl pb-3xl`}>
      <div className="flex flex-col gap-md">
        <span className={pixelLabel}>TECHNICAL SKILLS</span>
        <h2 id="skills-title" className="font-display text-display-lg-mobile text-text lg:text-display-lg text-balance">
          Keahlian &amp; <span className="text-primary">Stack</span>
        </h2>
      </div>

      <div className="items-stretch gap-xl grid grid-cols-1 md:grid-cols-2 mt-xl">
        {skillGroups.map((group) => {
          const accent = accentStyles[group.accent];
          return (
            <article key={group.id} className="flex flex-col gap-lg bg-surface-raised p-lg sm:p-xl border border-border rounded-md h-full">
              <header className="flex justify-between items-center gap-sm pb-md border-border border-b">
                <div className="flex items-center gap-sm">
                  <span className={`inline-block size-3 ${accent.dot}`} aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-text">{group.title}</h3>
                </div>
              </header>

              <p className="font-body text-body-sm text-muted text-pretty">{group.description}</p>

              <div className="flex flex-wrap gap-sm">
                {group.items.map((item) => {
                  const isSelected = selected?.group.id === group.id && selected.item.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelected({ group, item })}
                      className={`inline-flex min-h-11 max-w-full items-center rounded-sm border px-md py-sm font-body text-label-md transition-colors duration-[180ms] ${
                        isSelected ? accent.selected : `border-border bg-surface text-text ${accent.hover}`
                      }`}>
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
