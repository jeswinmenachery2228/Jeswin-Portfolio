"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Slow-drifting particle field behind the hero. Very light: ~40 dots,
 * stops when the hero is off screen or the tab is hidden, and is not
 * drawn at all for visitors who prefer reduced motion.
 */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const count = window.innerWidth < 640 ? 22 : 42;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: (Math.random() - 0.5) * 0.00012,
      hue: Math.random() < 0.5 ? "79,140,255" : "155,123,255",
      a: Math.random() * 0.5 + 0.25,
    }));

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x = (d.x + d.vx + 1) % 1;
        d.y = (d.y + d.vy + 1) % 1;
      }
      // faint links between close dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = (dots[i].x - dots[j].x) * w;
          const dy = (dots[i].y - dots[j].y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(79,140,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(dots[i].x * w, dots[i].y * h);
            ctx.lineTo(dots[j].x * w, dots[j].y * h);
            ctx.stroke();
          }
        }
      }
      for (const d of dots) {
        ctx.fillStyle = `rgba(${d.hue},${d.a})`;
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

/**
 * Types out the highlighted part of the hero title once. The full text is
 * in the server HTML (for search engines and screen readers) and the
 * space is reserved, so nothing shifts while it types.
 */
export function TypedText({ text, className }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setShown(i);
      if (i < text.length) timer = setTimeout(tick, 55 + Math.random() * 45);
    };
    // Start empty, then type after the heading has faded in
    timer = setTimeout(() => {
      setShown(0);
      timer = setTimeout(tick, 120);
    }, 350);
    return () => clearTimeout(timer);
  }, [text]);

  const typing = shown < text.length;
  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      {/* Invisible copy reserves the final width/height */}
      <span aria-hidden="true" className={`invisible ${className ?? ""}`}>
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 whitespace-pre-wrap">
        <span className={className}>{text.slice(0, shown)}</span>
        {/* zero-width wrapper so the caret never wraps onto a new line */}
        <span className="relative inline-block w-0">
          <span
            className={`absolute bottom-[0.12em] left-1 h-[0.82em] w-[3px] rounded-full bg-violet ${
              typing ? "" : "animate-blink"
            }`}
          />
        </span>
      </span>
    </span>
  );
}
