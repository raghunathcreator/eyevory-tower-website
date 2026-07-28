"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface StatDef {
  target: number;
  suffix: string;
  label: string;
  icon: ReactNode;
}

const stats: StatDef[] = [
  {
    target: 120,
    suffix: "M+",
    label: "Views across original content",
    icon: (
      <svg
        className="stat-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12z" />
        <circle cx="12" cy="12" r="3.2" />
      </svg>
    ),
  },
  {
    target: 350,
    suffix: "K+",
    label: "YouTube subscribers built organically",
    icon: (
      <svg
        className="stat-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    target: 250,
    suffix: "K+",
    label: "Instagram community",
    icon: (
      <svg
        className="stat-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function TrackRecord() {
  const rowRef = useRef<HTMLDivElement>(null);
  // Final values are the default state, so the real numbers are what
  // render server-side and before the observer fires — same progressive-
  // enhancement behavior as the original markup.
  const [displayValues, setDisplayValues] = useState<string[]>(
    stats.map((s) => `${s.target}${s.suffix}`)
  );

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function animateCount(index: number, target: number, suffix: string, duration: number) {
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        setDisplayValues((prev) => {
          const next = [...prev];
          next[index] = `${current}${suffix}`;
          return next;
        });
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (reduceMotion) {
              setDisplayValues(stats.map((s) => `${s.target}${s.suffix}`));
            } else {
              setDisplayValues(stats.map((s) => `0${s.suffix}`));
              stats.forEach((s, i) => animateCount(i, s.target, s.suffix, 1200));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(row);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="proven" id="proven">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Track Record</span>
          <h2>We don't guess what works.</h2>
          <p>We've learned from millions of viewers.</p>
        </div>
        <div className="stats-row" ref={rowRef}>
          {stats.map((stat, i) => (
            <div className="stat-item" key={stat.label}>
              {stat.icon}
              <div className="stat-number">{displayValues[i]}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
