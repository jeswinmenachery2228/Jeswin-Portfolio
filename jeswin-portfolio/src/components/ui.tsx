import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Section title. `pill` renders a small labelled badge above the title
 * (e.g. "My Work"); `icon` renders an icon in front of the title.
 */
export function SectionHeading({
  id,
  title,
  intro,
  pill,
  icon: Icon,
  className = "mb-10 md:mb-12",
  size = "lg",
}: {
  id: string;
  title: ReactNode;
  intro?: string;
  pill?: { label: string; icon: LucideIcon };
  icon?: LucideIcon;
  className?: string;
  size?: "lg" | "md";
}) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      {pill && (
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[12.5px] font-medium text-muted backdrop-blur">
          <pill.icon className="size-3.5 text-blue" aria-hidden="true" />
          {pill.label}
        </p>
      )}
      <h2
        id={id}
        className={`flex items-center gap-3 font-display leading-tight font-semibold tracking-tight text-ink ${
          size === "lg" ? "text-[28px] md:text-[34px]" : "text-[24px] md:text-[27px]"
        }`}
      >
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-raised/80 text-blue">
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
        <span>{title}</span>
      </h2>
      {intro && <p className="mt-4 text-[15.5px] leading-relaxed text-muted md:text-base">{intro}</p>}
    </Reveal>
  );
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-medium transition-all duration-200 ease-out select-none";

export const buttonStyles = {
  /* Electric blue (white text kept above 4.5:1 contrast) */
  primary: `${base} bg-[#336ae0] text-white shadow-[0_8px_30px_-8px_rgb(79_140_255/0.6)] hover:-translate-y-0.5 hover:bg-[#3a72e8] hover:shadow-[0_12px_36px_-8px_rgb(79_140_255/0.75)] active:translate-y-0`,
  /* Blue-to-violet, for "Let's Connect" and "View Details" */
  violet: `${base} bg-gradient-to-r from-[#4a5fe4] to-[#6d4fe8] text-white shadow-[0_8px_30px_-10px_rgb(155_123_255/0.7)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_-8px_rgb(155_123_255/0.8)] hover:brightness-110 active:translate-y-0`,
  secondary: `${base} border border-line bg-surface/60 text-ink backdrop-blur hover:-translate-y-0.5 hover:border-blue/50 hover:bg-raised active:translate-y-0`,
  ghost: `${base} text-muted hover:text-ink`,
};

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "blue" | "violet" }) {
  const tones = {
    default: "border-line bg-raised/70 text-[#c9d3e4]",
    blue: "border-blue/30 bg-blue/10 text-[#9cc0ff]",
    violet: "border-violet/30 bg-violet/10 text-[#c4b2ff]",
  };
  return (
    <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[12.5px] leading-none font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
