"use client";

import { ArrowRight, CodeXml, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navItems, profile } from "@/data/profile";
import { buttonStyles } from "./ui";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const lockUntil = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Blur the bar once the page is scrolled; mark Contact active at the very bottom
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && Date.now() > lockUntil.current) setActive("contact");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Drawer: Escape closes it, page scroll is locked, focus moves in and back out
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstLink.current?.focus(), 50);
    const button = menuButton.current;
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setActive(id);
    lockUntil.current = Date.now() + 1000;
    setOpen(false);
    requestAnimationFrame(() => {
      document.body.style.overflow = "";
      document.getElementById(id)?.scrollIntoView();
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line/70 bg-bg/70 shadow-[0_10px_30px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[72px] md:px-8">
        <a href="#home" onClick={go("home")} className="group flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
          <CodeXml className="size-6 text-blue transition-transform duration-300 group-hover:-rotate-6" aria-hidden="true" />
          <span className="font-display text-[19px] font-semibold tracking-tight text-ink">{profile.firstName}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block px-3.5 py-2 text-[14.5px] transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue to-violet shadow-[0_0_10px_rgb(155_123_255/0.8)]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <a href="#contact" onClick={go("contact")} className={`${buttonStyles.violet} !min-h-10 !px-4 !text-[14px]`}>
              Let&apos;s Connect
            </a>
          </div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-xl border border-line bg-surface/70 text-ink transition-colors hover:border-blue/50 lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 h-dvh bg-[#05081280] backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="fixed top-0 right-0 z-50 flex h-dvh w-[min(320px,86vw)] flex-col border-l border-line bg-surface/95 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-line/70 px-5">
                <span className="flex items-center gap-2.5">
                  <CodeXml className="size-6 text-blue" aria-hidden="true" />
                  <span className="font-display text-[18px] font-semibold text-ink">{profile.firstName}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-11 place-items-center rounded-xl border border-line text-ink transition-colors hover:border-blue/50"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-1 p-4">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={active === item.id ? "location" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[16px] transition-colors ${
                        active === item.id ? "bg-raised text-ink ring-1 ring-line" : "text-muted hover:bg-raised/60 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {active === item.id && <span className="size-1.5 rounded-full bg-violet shadow-[0_0_8px_rgb(155_123_255)]" />}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto border-t border-line/70 p-4">
                <a href="#contact" onClick={go("contact")} className={`${buttonStyles.violet} w-full`}>
                  Let&apos;s Connect <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
