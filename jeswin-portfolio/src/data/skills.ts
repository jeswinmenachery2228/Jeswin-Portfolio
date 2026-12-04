/**
 * Skills grouped by category. `level` is self-assessed and only
 * shown when a visitor switches on "Show self-rated level".
 */
export type Level = "Beginner" | "Intermediate" | "Expert";

export type Skill = { name: string; level?: Level };

export type SkillGroup = {
  id: string;
  title: string;
  short: string;
  blurb: string;
  icon: "code" | "layout" | "server" | "database" | "chart" | "git";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    short: "Languages",
    blurb: "The languages I write most of my code in.",
    icon: "code",
    skills: [
      { name: "JavaScript", level: "Expert" },
      { name: "Python", level: "Expert" },
      { name: "Java", level: "Expert" },
      { name: "C / C++", level: "Beginner" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    short: "Frontend",
    blurb: "Building interfaces for the web.",
    icon: "layout",
    skills: [
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Intermediate" },
      { name: "React.js", level: "Expert" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    short: "Backend",
    blurb: "Servers, APIs and application logic.",
    icon: "server",
    skills: [
      { name: "Node.js", level: "Expert" },
      { name: "Express.js", level: "Expert" },
      { name: "REST APIs", level: "Intermediate" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    short: "Databases",
    blurb: "Storing and querying application data.",
    icon: "database",
    skills: [
      { name: "MySQL", level: "Expert" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Firebase / Firestore" },
    ],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    short: "Analytics",
    blurb: "Turning raw data into findings.",
    icon: "chart",
    skills: [
      { name: "Data Analytics", level: "Expert" },
      { name: "Python data analysis" },
      { name: "Excel", level: "Intermediate" },
      { name: "Power BI", level: "Beginner" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    short: "Tools",
    blurb: "Version control and collaboration.",
    icon: "git",
    skills: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
    ],
  },
];
