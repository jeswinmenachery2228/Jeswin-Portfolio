import { Building2, GraduationCap, MapPin, Target, UserRound } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./ui";

const interests = [
  "Software engineering",
  "Backend development",
  "Web technologies",
  "Database management",
  "Data analytics",
  "Machine learning",
];

export function About() {
  const facts = [
    { icon: GraduationCap, label: "Education", value: profile.education.course },
    { icon: Building2, label: "Institute", value: profile.education.institute },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Target, label: "Goal", value: "Seeking software development internship opportunities" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <SectionHeading id="about-title" title="About Me" icon={UserRound} className="mb-6" />
          <Reveal>
            <div className="space-y-4 text-[16px] leading-[1.75] text-muted">
              <p>
                I&apos;m a third-year <span className="text-ink">Diploma in Computer Engineering</span> student at St.
                Xavier&apos;s Technical Institute with an interest in building software applications and solving practical
                problems using technology.
              </p>
              <p>
                I enjoy working with software engineering, backend development, web technologies, databases and data
                analytics. I&apos;ve trained machine learning models on a century of climate data, and worked on the
                backend and database of a secure online examination platform with my college team.
              </p>
              <p>
                I&apos;m growing my skills through academic and independent projects, and I&apos;m looking for an internship
                where I can gain industry experience and contribute to meaningful work.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Interests">
              {interests.map((i) => (
                <li key={i} className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[13px] text-[#c9d3e4]">
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-16">
          <aside aria-label="Profile summary" className="card p-6 md:p-7">
            <dl className="space-y-5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-raised text-blue">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[14px] font-semibold text-ink">{label}</dt>
                    <dd className="mt-0.5 text-[14.5px] leading-snug text-muted">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
