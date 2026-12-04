"use client";

import { ArrowUpRight, Clock, GitFork, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { GitHubIcon } from "./icons";

type Repo = {
  name: string;
  fullName: string;
  description: string;
  language: string | null;
  url: string;
  updated?: string;
  collaborative: boolean;
};

/** Shown immediately and kept if the GitHub API is unavailable or rate limited. */
const fallback: Repo[] = [
  {
    name: "global-warming-prediction",
    fullName: "jeswinmenachery2228/global-warming-prediction",
    description: "Predicting global land temperature with Linear Regression and Random Forest",
    language: "Python",
    url: "https://github.com/jeswinmenachery2228/global-warming-prediction",
    collaborative: false,
  },
  {
    name: "Trityanetra",
    fullName: "samarthkale099/Trityanetra",
    description: "Secure coding exam platform: AST plagiarism detection, Judge0 execution, exam monitoring",
    language: "TypeScript",
    url: "https://github.com/samarthkale099/Trityanetra",
    collaborative: true,
  },
];

/** Repositories I contribute to under other accounts. */
const collaborativeRepos = ["samarthkale099/Trityanetra"];

const langColor: Record<string, string> = {
  Python: "#4f8cff",
  TypeScript: "#9b7bff",
  JavaScript: "#e6c86e",
  Java: "#d88b5c",
};

type ApiRepo = {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
};

const toRepo = (r: ApiRepo, collaborative: boolean): Repo => ({
  name: r.name,
  fullName: r.full_name,
  description: r.description ?? "",
  language: r.language,
  url: r.html_url,
  updated: r.pushed_at,
  collaborative,
});

export function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[]>(fallback);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const get = (url: string) =>
      fetch(url, { signal: ctrl.signal, headers: { Accept: "application/vnd.github+json" } }).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      });

    Promise.all([
      get(`https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=12`) as Promise<ApiRepo[]>,
      Promise.all(collaborativeRepos.map((r) => get(`https://api.github.com/repos/${r}`) as Promise<ApiRepo>)),
    ])
      .then(([own, collab]) => {
        const list = [...own.filter((r) => !r.fork).map((r) => toRepo(r, false)), ...collab.map((r) => toRepo(r, true))];
        if (list.length) {
          setRepos(list);
          setLive(true);
        }
      })
      .catch(() => {
        /* Keep the static list. */
      });
    return () => ctrl.abort();
  }, []);

  const fmt = (iso?: string) =>
    iso ? new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" }).format(new Date(iso)) : null;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_2fr]">
      <div className="card flex flex-col p-6 sm:p-7">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-xl border border-line bg-raised text-ink">
            <GitHubIcon className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-[17px] font-semibold text-ink">GitHub</p>
            <p className="truncate font-mono text-[13px] text-muted">@{profile.githubUser}</p>
          </div>
        </div>
        <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
          My code, project write-ups and the repositories I contribute to. Each project includes a README explaining
          how it works and how to run it.
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-raised px-5 text-[15px] font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-blue/50 lg:mt-auto"
        >
          Visit GitHub Profile <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {repos.map((r) => (
            <li key={r.fullName}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group flex h-full flex-col p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2 font-mono text-[14px] font-medium text-ink">
                    <GitFork className="size-4 shrink-0 text-faint" aria-hidden="true" />
                    <span className="truncate">{r.name}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-muted">{r.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-[12.5px] text-faint">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full" style={{ background: langColor[r.language] ?? "#a9b4c7" }} />
                      {r.language}
                    </span>
                  )}
                  {r.collaborative && (
                    <span className="flex items-center gap-1.5 text-[#c4b2ff]">
                      <Users className="size-3.5" aria-hidden="true" /> Collaborator
                    </span>
                  )}
                  {fmt(r.updated) && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" /> Updated {fmt(r.updated)}
                    </span>
                  )}
                </div>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 font-mono text-[11.5px] text-faint" aria-live="polite">
          <span className={`size-1.5 rounded-full ${live ? "bg-blue" : "bg-line"}`} />
          {live ? "Loaded live from the GitHub API" : "Repository list"}
        </p>
      </div>
    </div>
  );
}
