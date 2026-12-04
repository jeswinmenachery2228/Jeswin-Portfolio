import { ArrowRight, ChartColumnBig, ChevronDown, CodeXml, GraduationCap, Mail, MonitorSmartphone, ServerCog } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroLaptop } from "./hero-laptop";
import { Particles, TypedText } from "./hero-effects";
import { GitHubIcon } from "./icons";
import { Reveal } from "./reveal";
import { buttonStyles } from "./ui";

const focusAreas = [
  { label: "Software Development", icon: CodeXml },
  { label: "Backend Engineering", icon: ServerCog },
  { label: "Web Development", icon: MonitorSmartphone },
  { label: "Data Analytics", icon: ChartColumnBig },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-24 pb-10 md:pt-32 md:pb-14">
      {/* Background: gradient wash, grid, particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_35%,rgb(109_79_232/0.22),transparent_65%),radial-gradient(ellipse_60%_50%_at_15%_10%,rgb(79_140_255/0.18),transparent_60%)]" />
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute top-24 right-[10%] size-[460px] animate-drift rounded-full bg-violet/15 blur-[120px]" />
        <Particles />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-6">
          <div className="pt-6 lg:pt-10">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[13px] font-medium text-[#c9d3e4] backdrop-blur">
                <GraduationCap className="size-4 text-blue" aria-hidden="true" />
                {profile.title}
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1
                id="hero-title"
                className="font-display text-[40px] leading-[1.06] font-bold tracking-[-0.03em] text-ink sm:text-[54px] lg:text-[60px]"
              >
                Building Ideas Into <TypedText text="Digital Experiences." className="text-gradient" />
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted md:text-[17px]">
                I&apos;m <span className="text-ink">{profile.name}</span>, a Computer Engineering student passionate about
                software development, backend engineering, web technologies and data analytics.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#projects" className={`${buttonStyles.primary} group`}>
                  View Projects
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <a href="#contact" className={buttonStyles.secondary}>
                  <Mail className="size-4" aria-hidden="true" /> Contact Me
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
                  <GitHubIcon className="size-4" /> GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mx-auto w-full max-w-[560px] lg:-mr-6">
            <HeroLaptop />
          </Reveal>
        </div>

        {/* Focus strip */}
        <Reveal delay={0.25}>
          <ul
            aria-label="What I focus on"
            className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-line/80 bg-surface/50 backdrop-blur-md md:mt-6 md:grid-cols-4"
          >
            {focusAreas.map(({ label, icon: Icon }, i) => (
              <li
                key={label}
                className={`group flex flex-col items-center gap-2.5 px-3 py-5 text-center md:py-6 ${
                  i % 2 === 1 ? "border-l border-line/70" : ""
                } ${i >= 2 ? "border-t border-line/70 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-raised/80 text-violet transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-violet/50 group-hover:shadow-[0_0_24px_-4px_rgb(155_123_255/0.6)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-[13.5px] font-medium text-ink md:text-[14px]">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About"
            className="grid size-10 animate-bob place-items-center rounded-full text-muted transition-colors hover:text-ink"
          >
            <ChevronDown className="size-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
