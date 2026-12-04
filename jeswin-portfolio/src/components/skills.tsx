"use client";

import { ChartNoAxesColumn, CodeXml, Database, GitBranch, LayoutTemplate, Server } from "lucide-react";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { skillGroups, type Level, type SkillGroup } from "@/data/skills";

const icons: Record<SkillGroup["icon"], typeof CodeXml> = {
  code: CodeXml,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  chart: ChartNoAxesColumn,
  git: GitBranch,
};

const levelTone: Record<Level, string> = {
  Expert: "text-[#9cc0ff]",
  Intermediate: "text-[#c4b2ff]",
  Beginner: "text-faint",
};

/** Toggle that reveals self-rated levels. Sits next to the section title. */
export function LevelToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex shrink-0 cursor-pointer items-center gap-3 text-[13.5px] text-muted select-none">
      <span>Show self-rated level</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        className={`relative h-6 w-11 rounded-full border transition-colors duration-200 ${
          on ? "border-blue/60 bg-blue/70" : "border-line bg-raised"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 size-[18px] rounded-full bg-ink shadow transition-transform duration-200 ${
            on ? "translate-x-5" : ""
          }`}
        />
      </button>
    </label>
  );
}

export function SkillsGrid({ heading }: { heading: ReactNode }) {
  const [showLevels, setShowLevels] = useState(false);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        {heading}
        <LevelToggle on={showLevels} onChange={setShowLevels} />
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon];
          return (
            <motion.li
              key={g.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card card-hover group p-5"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-raised text-blue transition-all duration-300 group-hover:-rotate-6 group-hover:border-blue/50 group-hover:text-[#8fb4ff] group-hover:shadow-[0_0_24px_-4px_rgb(79_140_255/0.55)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-semibold tracking-tight text-ink">{g.title}</h3>
                  <p className="text-[13px] text-faint">{g.blurb}</p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg/50 px-2.5 py-1.5 text-[13px] text-ink transition-colors duration-200 hover:border-violet/40"
                  >
                    {s.name}
                    {showLevels && s.level && (
                      <span className={`border-l border-line pl-2 font-mono text-[10.5px] ${levelTone[s.level]}`}>{s.level}</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>

      <p className="mt-5 text-[13px] text-faint" aria-live="polite">
        {showLevels ? "Levels are my own assessment of where I am today, not certifications." : ""}
      </p>
    </div>
  );
}
