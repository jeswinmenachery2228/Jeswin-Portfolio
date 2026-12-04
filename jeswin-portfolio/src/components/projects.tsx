"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  BrainCircuit,
  ChartLine,
  Database,
  FlaskConical,
  FolderCode,
  LayoutDashboard,
  Layers,
  ListChecks,
  Sparkles,
  User,
  UserCog,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { otherWork, projects, showOtherWork, type DetailBlock, type DetailIcon, type Project } from "@/data/projects";
import { GitHubIcon } from "./icons";
import { ClimateArt, ExamArt } from "./project-visuals";
import { Reveal } from "./reveal";
import { buttonStyles, Chip } from "./ui";

const tabIcons: Record<DetailIcon, LucideIcon> = {
  overview: LayoutDashboard,
  dataset: Database,
  analysis: ChartLine,
  models: BrainCircuit,
  results: Sparkles,
  learnings: BookOpenText,
  role: UserCog,
  architecture: Layers,
  features: ListChecks,
  testing: FlaskConical,
};

function TypeBadge({ type }: { type: Project["type"] }) {
  const individual = type === "Individual Project";
  const Icon = individual ? User : Users;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[12px] font-medium ${
        individual ? "border-blue/35 bg-blue/10 text-[#9cc0ff]" : "border-violet/35 bg-violet/10 text-[#c4b2ff]"
      }`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {type}
    </span>
  );
}

/* ---------- Card with hover tilt ---------- */

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 220, damping: 22 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 220, damping: 22 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <Reveal className="[perspective:1400px]">
      <motion.article
        aria-labelledby={`${project.slug}-title`}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY }}
        className="card group grid grid-cols-[minmax(0,1fr)] overflow-hidden !rounded-[20px] transition-[border-color,box-shadow] duration-300 hover:border-violet/50 hover:shadow-[0_0_0_1px_rgb(155_123_255/0.15),0_24px_60px_-24px_rgb(0_0_0/0.8),0_12px_50px_-16px_rgb(109_79_232/0.45)] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
      >
        {/* Mouse shortcut to the details; keyboard users use the View Details button */}
        <div
          onClick={onOpen}
          className="relative aspect-[16/11] cursor-pointer overflow-hidden border-b border-line/80 md:aspect-auto md:min-h-[300px] md:border-r md:border-b-0"
        >
          <div
            className={`absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
              project.visual === "climate"
                ? "bg-[radial-gradient(ellipse_at_40%_45%,#1b2b5e,#0b1020_75%)]"
                : "bg-[radial-gradient(ellipse_at_55%_50%,#2a1d63,#0b1020_75%)]"
            }`}
          >
            {project.visual === "climate" ? <ClimateArt /> : <ExamArt />}
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-7">
          <p className="font-mono text-[11.5px] tracking-wide text-faint">{project.category}</p>
          <h3 id={`${project.slug}-title`} className="mt-1.5 font-display text-[21px] leading-snug font-semibold tracking-tight text-ink md:text-[23px]">
            {project.shortTitle}
          </h3>
          <div className="mt-2.5">
            <TypeBadge type={project.type} />
          </div>
          <p className="mt-3.5 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            <span className="font-medium text-ink">{project.type === "Individual Project" ? "My work: " : "My role: "}</span>
            {project.type === "Individual Project" ? "the complete project, from data cleaning to evaluation" : project.role.join(" · ")}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.secondary} !min-h-10 !px-4 !text-[14px]`}
              aria-label={`${project.shortTitle} on GitHub (opens in a new tab)`}
            >
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <button type="button" onClick={onOpen} className={`${buttonStyles.violet} group/btn !min-h-10 !px-4 !text-[14px]`} aria-haspopup="dialog">
              View Details
              <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

/* ---------- Detail content ---------- */

function Block({ block }: { block: DetailBlock }) {
  switch (block.kind) {
    case "heading":
      return <h4 className="pt-2 font-display text-[16px] font-semibold tracking-tight text-ink">{block.text}</h4>;
    case "text":
      return <p className="text-[15px] leading-relaxed text-muted">{block.text}</p>;
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
              <span className="mt-[10px] size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      );
    case "stats":
      return (
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {block.items.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-xl border border-line bg-raised/50 p-4">
              <dt className="mt-1 text-[12.5px] leading-snug text-faint">{s.label}</dt>
              <dd className="font-display text-[20px] font-semibold tracking-tight text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "table":
      return (
        <div>
          <div className="thin-scroll overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="bg-raised/70">
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className="px-4 py-3 font-mono text-[12px] font-medium tracking-wide text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, ri) => (
                  <tr key={ri} className="border-t border-line/80">
                    {r.map((cell, ci) =>
                      ci === 0 ? (
                        <th key={ci} scope="row" className="px-4 py-3 align-top font-medium text-ink">
                          {cell}
                        </th>
                      ) : (
                        <td key={ci} className="px-4 py-3 align-top text-muted">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-2.5 text-[13px] text-faint">{block.note}</p>}
        </div>
      );
    case "images":
      return (
        <div className={`grid gap-4 ${block.items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {block.items.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-xl border border-line bg-raised/40">
              <div className="bg-white p-2">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.w}
                  height={img.h}
                  sizes={block.items.length > 1 ? "(min-width: 768px) 340px, 90vw" : "(min-width: 768px) 680px, 90vw"}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 text-[13px] text-muted">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "flow":
      return (
        <ol className="relative space-y-4 border-l border-line pl-6">
          {block.items.map((f, i) => (
            <li key={f.title} className="relative">
              <span className="absolute top-0.5 -left-[35px] grid size-[22px] place-items-center rounded-full border border-line bg-surface font-mono text-[11px] text-blue">
                {i + 1}
              </span>
              <p className="font-medium text-ink">{f.title}</p>
              <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted">{f.text}</p>
            </li>
          ))}
        </ol>
      );
  }
}

/* ---------- Tabbed details dialog ---------- */

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const [shownSlug, setShownSlug] = useState<string | null>(null);

  // Reset to the first tab whenever a different project opens
  if (project && project.slug !== shownSlug) {
    setShownSlug(project.slug);
    setTab(0);
  }

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
      d.querySelector<HTMLElement>("[data-dialog-close]")?.focus();
    }
    if (!project && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!project) return;
    const n = project.details.length;
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = -1;
    if (e.key in keys) next = (tab + keys[e.key] + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const section = project?.details[tab];
  const Icon = project?.visual === "climate" ? ChartLine : FolderCode;

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && section && (
        <div className="flex h-[min(720px,calc(100dvh-1.5rem))] flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-raised text-violet">
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="dialog-title" className="truncate font-display text-[17px] font-semibold tracking-tight text-ink sm:text-[19px]">
                  {project.shortTitle}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <TypeBadge type={project.type} />
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] text-muted transition-colors hover:text-ink"
                  >
                    <GitHubIcon className="size-3.5" /> Repository <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-dialog-close
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-blue/50 hover:text-ink"
            >
              <X className="size-5" />
            </button>
          </header>

          <div className="flex min-h-0 flex-1 flex-col md:flex-row">
            <div
              role="tablist"
              aria-label={`${project.shortTitle} sections`}
              aria-orientation="vertical"
              className="thin-scroll flex shrink-0 gap-1 overflow-x-auto border-b border-line p-2 md:w-[200px] md:flex-col md:overflow-visible md:border-r md:border-b-0 md:p-3"
            >
              {project.details.map((s, i) => {
                const TIcon = tabIcons[s.icon];
                const selected = i === tab;
                return (
                  <button
                    key={s.title}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${project.slug}-${i}`}
                    aria-selected={selected}
                    aria-controls="dialog-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={onTabKey}
                    className={`relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[14px] whitespace-nowrap transition-colors duration-200 ${
                      selected ? "text-ink" : "text-muted hover:bg-raised/50 hover:text-ink"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="dialog-tab"
                        className="absolute inset-0 rounded-lg border border-blue/30 bg-blue/10"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <TIcon className={`relative size-4 ${selected ? "text-blue" : ""}`} aria-hidden="true" />
                    <span className="relative">{s.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              ref={panelRef}
              id="dialog-panel"
              role="tabpanel"
              aria-labelledby={`tab-${project.slug}-${tab}`}
              tabIndex={0}
              className="thin-scroll min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7"
            >
              <motion.div key={`${project.slug}-${tab}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
                <h3 className="mb-5 font-display text-[20px] font-semibold tracking-tight text-ink">{section.title}</h3>
                {tab === 0 && project.credit && (
                  <p className="mb-5 rounded-xl border border-violet/30 bg-violet/[0.07] px-4 py-3 text-[14px] leading-relaxed text-[#d6cbff]">
                    <Users className="mr-2 inline size-4 -translate-y-px" aria-hidden="true" />
                    {project.credit}
                  </p>
                )}
                <div className="space-y-4">
                  {section.blocks.map((b, bi) => (
                    <Block key={bi} block={b} />
                  ))}
                </div>
                {tab === 0 && (
                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                    {project.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* ---------- Section body ---------- */

export function ProjectShowcase() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const current = projects.find((p) => p.slug === openSlug) ?? null;

  return (
    <>
      <div className="space-y-6 md:space-y-8">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setOpenSlug(p.slug)} />
        ))}
      </div>

      {showOtherWork && (
        <Reveal className="mt-10">
          <div className="card p-6 sm:p-7">
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="flex items-center gap-2.5 font-display text-[18px] font-semibold tracking-tight text-ink">
                <FolderCode className="size-5 text-violet" aria-hidden="true" /> Other academic work
              </h3>
              <p className="text-[13px] text-faint">Academic projects and ideas · no public repository yet</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {otherWork.map((w) => (
                <li key={w.title} className="flex items-center justify-between gap-3 rounded-xl border border-line/80 bg-bg/30 px-4 py-3.5">
                  <span className="text-[14.5px] text-ink">{w.title}</span>
                  <span className="shrink-0 font-mono text-[11px] text-faint">{w.area}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      <ProjectDialog project={current} onClose={() => setOpenSlug(null)} />
    </>
  );
}
