import { ArrowUpRight, Briefcase, CodeXml, FolderGit2, GraduationCap, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { FooterYear } from "./footer-year";
import { GitHubActivity } from "./github-activity";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { ProjectShowcase } from "./projects";
import { Reveal } from "./reveal";
import { SkillsGrid } from "./skills";
import { buttonStyles, SectionHeading } from "./ui";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SkillsGrid
          heading={
            <SectionHeading
              id="skills-title"
              title="Technical Skills"
              icon={CodeXml}
              className="mb-0"
              intro="The languages, frameworks and tools I use, grouped by where they fit."
            />
          }
        />
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-16 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgb(109_79_232/0.12),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="projects-title"
          pill={{ label: "My Work", icon: Briefcase }}
          title="Featured Projects"
          intro="A collection of academic and personal projects that showcase my skills and interests in software development and data analytics."
        />
        <ProjectShowcase />
      </div>
    </section>
  );
}

export function GitHubSection() {
  return (
    <section id="github" aria-labelledby="github-title" className="relative py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          id="github-title"
          pill={{ label: "Open Source", icon: FolderGit2 }}
          title="GitHub & Repositories"
          intro="Everything here links to the real code."
        />
        <Reveal>
          <GitHubActivity />
        </Reveal>
      </div>
    </section>
  );
}

/** Education and Contact sit side by side on wide screens. */
export function EducationAndContact() {
  const { course, institute, year, city } = profile.education;
  const hasEmail = profile.email.length > 0;

  return (
    <div className="relative py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 md:px-8 lg:grid-cols-2">
        {/* Education */}
        <section id="education" aria-labelledby="education-title" className="card p-6 sm:p-8">
          <SectionHeading id="education-title" title="Education" icon={GraduationCap} size="md" className="mb-7" />
          <Reveal>
            <ol className="relative ml-2 border-l border-line pl-7">
              <li className="relative">
                <span className="absolute top-1 -left-[37px] grid size-[18px] place-items-center rounded-full border border-violet/60 bg-bg">
                  <span className="size-2 rounded-full bg-violet shadow-[0_0_12px_2px_rgb(155_123_255/0.7)]" />
                </span>
                <h3 className="font-display text-[19px] font-semibold tracking-tight text-ink">{course}</h3>
                <p className="mt-1.5 text-[15px] text-ink/85">{institute}</p>
                <p className="mt-1 text-[14.5px] text-muted">{year}</p>
                <p className="mt-1 flex items-center gap-1.5 text-[14px] text-muted">
                  <MapPin className="size-3.5" aria-hidden="true" /> {city}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Areas I've worked on in projects">
                  {["Data science & analytics", "Backend & databases", "Web development", "Data structures & algorithms"].map((t) => (
                    <li key={t} className="rounded-lg border border-line bg-bg/40 px-2.5 py-1.5 text-[12.5px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            </ol>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="card relative overflow-hidden p-6 sm:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-20 size-[320px] rounded-full bg-violet/15 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 size-[280px] rounded-full bg-blue/10 blur-[90px]" />
          <div className="relative">
            <SectionHeading id="contact-title" title="Let's Build Something Together." icon={Send} size="md" className="mb-4" />
            <Reveal>
              <p className="max-w-md text-[15.5px] leading-relaxed text-muted">
                I&apos;m open to internship opportunities, collaborations and interesting software development projects.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {hasEmail && (
                  <a href={`mailto:${profile.email}`} className={buttonStyles.primary}>
                    <Mail className="size-4" aria-hidden="true" /> Email Me
                  </a>
                )}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={hasEmail ? buttonStyles.secondary : buttonStyles.primary}
                >
                  <GitHubIcon className="size-4" /> GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
                    <LinkedInIcon className="size-4" /> LinkedIn
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {profile.phone && (
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={buttonStyles.secondary}>
                    <Phone className="size-4" aria-hidden="true" /> {profile.phone}
                  </a>
                )}
              </div>
              {hasEmail && (
                <div className="mt-3 -ml-3">
                  <CopyEmail email={profile.email} />
                </div>
              )}
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-[16px] font-semibold tracking-tight text-ink">{profile.name}</p>
          <p className="mt-0.5 text-[14px] text-muted">{profile.title}</p>
          <p className="mt-3 text-[13.5px] text-faint">Designed and built with curiosity, creativity and code.</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-blue/50 hover:text-ink"
            >
              <GitHubIcon className="size-[18px]" />
            </a>
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-blue/50 hover:text-ink"
              >
                <Mail className="size-[18px]" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="grid size-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-blue/50 hover:text-ink"
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
            )}
            <a
              href="#home"
              className="ml-2 inline-flex items-center gap-1 text-[13.5px] text-muted transition-colors hover:text-ink"
            >
              Back to top <ArrowUpRight className="size-3.5 -rotate-45" aria-hidden="true" />
            </a>
          </div>
          <p className="font-mono text-[12px] text-faint">
            © <FooterYear /> {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
