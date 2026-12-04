/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR DETAILS. Edit this file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 *  • Leave `email`, `linkedin` or `phone` as an empty string ("")
 *    and the matching buttons are hidden automatically, so the
 *    site never shows a broken or placeholder link.
 *  • `siteUrl` is used for SEO and social previews. It is detected
 *    automatically on Vercel.
 */
export const profile = {
  name: "Jeswin Menachery",
  firstName: "Jeswin",
  initials: "JM",
  title: "Computer Engineering Student",
  location: "Mumbai, India",

  email: "" as string, // e.g. "yourname@gmail.com"
  linkedin: "" as string, // e.g. "https://www.linkedin.com/in/your-handle"
  phone: "" as string, // optional, e.g. "+91 98765 43210"

  githubUser: "jeswinmenachery2228",
  github: "https://github.com/jeswinmenachery2228",

  // On Vercel this is filled in automatically; set NEXT_PUBLIC_SITE_URL
  // (or replace this line) if you use a custom domain.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  education: {
    course: "Diploma in Computer Engineering",
    institute: "St. Xavier's Technical Institute",
    year: "Third Year",
    city: "Mumbai, Maharashtra",
  },

  interests: [
    "Software Development",
    "Software Engineering",
    "Full-Stack Development",
    "Backend Development",
    "Web Development",
    "Data Analytics",
  ],
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
