# Jeswin Menachery · Developer Portfolio

A personal developer portfolio built with **Next.js 16, TypeScript, Tailwind CSS 4, Motion (Framer Motion) and Lucide icons**. It's dark, responsive and accessible, and it builds to a fully static site.

Sections: Home · About · Skills · Projects (cards + tabbed detail view) · GitHub · Education & Contact.

Interactive touches: smooth scrolling, reveal-on-scroll, card hover tilt, typing hero title, animated particle background, active-section underline in the nav, slide-in mobile menu.

---

## 1. Before you share it: add your details

Open **`src/data/profile.ts`** and fill in:

| Field      | What to put                                   | If left empty (`""`)            |
|------------|-----------------------------------------------|---------------------------------|
| `email`    | Your professional email                       | Email buttons are hidden        |
| `linkedin` | Full LinkedIn URL, once you've made a profile | LinkedIn button is hidden       |
| `phone`    | Optional phone number                         | Phone button is hidden          |
| `name`     | Check that the full name is spelled correctly | n/a                             |

Nothing else needs changing. The site never shows an empty or fake link.

---

## 2. Run it on your computer

You need **Node.js 20 or newer** ([nodejs.org](https://nodejs.org)).

```bash
npm install      # first time only
npm run dev      # start the site at http://localhost:3000
```

Other commands:

```bash
npm run build    # production build (also checks types)
npm run start    # serve the production build locally
npm run lint     # check code quality
```

---

## 3. Deploy to Vercel (free)

**Option A: from GitHub (recommended)**

1. Create a new repository on GitHub (for example `portfolio`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio website"
   git branch -M main
   git remote add origin https://github.com/jeswinmenachery2228/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in with GitHub and click **Add New → Project**.
3. Import the repository. Vercel detects Next.js automatically; keep the default settings.
4. Click **Deploy**. You'll get a URL like `https://portfolio-xxxx.vercel.app`.

From then on, every `git push` to `main` redeploys the site automatically.

**Option B: from the command line**

```bash
npm install -g vercel
vercel          # follow the prompts; creates a preview deployment
vercel --prod   # publish to production
```

**Custom domain (optional):** In Vercel, go to Project → Settings → Domains to add one. Then add an environment variable `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` (Settings → Environment Variables) and redeploy so social previews use your domain. On a plain `*.vercel.app` address this is detected automatically.

---

## 4. Updating content later

All content lives in `src/data/`. You rarely need to touch the components.

| To change…                         | Edit                                   |
|------------------------------------|----------------------------------------|
| Name, contact details, education   | `src/data/profile.ts`                  |
| Skills, categories, self-rated levels | `src/data/skills.ts`                |
| Featured projects and their write-ups | `src/data/projects.ts`              |
| "Other academic work" list         | `otherWork` in `src/data/projects.ts` (set `showOtherWork = false` to hide it) |
| Repositories in the GitHub section | Loaded live from the GitHub API. Add collaborative repos to `collaborativeRepos` in `src/components/github-activity.tsx` |
| Project chart images               | `public/projects/…`                    |

**Adding a project:** copy one object in the `projects` array, change the text, links and `tech` list, and set `type` to `"Individual Project"` or `"Collaborative College Project"`. Detail sections are built from simple blocks (`text`, `list`, `stats`, `table`, `images`, `flow`). See the existing projects for examples.

**Adding a profile photo:** the site uses no photo by design. To add one, put it in `public/` and show it in the profile panel in `src/components/about.tsx`.

---

## 5. Project structure

```
src/
  app/
    layout.tsx            fonts, SEO and Open Graph metadata
    page.tsx              page sections in order + structured data
    globals.css           colour tokens, card styles, animations
    icon.svg              favicon
    opengraph-image.tsx   social preview image (generated at build)
    robots.ts, sitemap.ts
  components/
    nav.tsx               sticky nav, active-section underline, slide-in mobile menu
    hero.tsx              hero layout + focus strip
    hero-laptop.tsx       glowing laptop illustration (SVG)
    hero-effects.tsx      particle background + typing title
    about.tsx
    skills.tsx            skill groups + self-rated level toggle
    projects.tsx          tilting project cards + tabbed detail dialog
    project-visuals.tsx   globe and exam-laptop card illustrations (SVG)
    github-activity.tsx   live repository list with static fallback
    sections.tsx          Skills, Projects, GitHub, Education & Contact, Footer
    ui.tsx, reveal.tsx, icons.tsx, providers.tsx, copy-email.tsx, footer-year.tsx
  data/
    profile.ts, skills.ts, projects.ts
public/projects/climate/  charts from the global-warming-prediction repository
```

---

## 6. Notes on accuracy

- Project details, technologies and results were checked against the actual repositories:
  - [global-warming-prediction](https://github.com/jeswinmenachery2228/global-warming-prediction): metrics come from the repository's saved results (`results/sample_output.txt`).
  - [Trityanetra](https://github.com/samarthkale099/Trityanetra): the frontend is listed as **React + Vite** because that is what the code uses today. The repository README still mentions Next.js 14 from an earlier version.
- Trityanetra is presented as a team project, owned by @samarthkale099 and built with @Manthan-Gholap. Only your stated contributions (backend, database, testing/debugging) are claimed.
- Skill levels are hidden by default and clearly labelled as self-assessed when shown.
- No contact form is included. A form needs a backend or email service to work, so the site uses direct email links instead.

## Accessibility and performance

- Semantic landmarks, skip link, visible focus styles, keyboard-usable menu and dialog (Esc closes it).
- Respects **prefers-reduced-motion**: particles, typing, tilt and movement are switched off and only short fades remain.
- Text contrast meets WCAG AA on the dark theme.
- Static pre-rendering, optimised fonts via `next/font`, and `next/image` for charts.
