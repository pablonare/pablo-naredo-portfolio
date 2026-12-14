"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fades content in when it scrolls into view. Content stays visible without JS. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHeading({ kicker, title, intro, dark = false }: { kicker: string; title: string; intro?: string; dark?: boolean }) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className={`mb-3 text-sm font-semibold ${dark ? "text-accent-soft" : "text-accent"}`}>{kicker}</p>
      <h2 className={`font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-bold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

type IconName = "mail" | "linkedin" | "download" | "arrow" | "pin" | "check" | "copy" | "menu" | "close" | "link";

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, viewBox: "0 0 24 24" };
  switch (name) {
    case "mail":
      return (<svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>);
    case "linkedin":
      return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>);
    case "download":
      return (<svg {...common}><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>);
    case "arrow":
      return (<svg {...common}><path d="M5 12h14m0 0-5-5m5 5-5 5" /></svg>);
    case "pin":
      return (<svg {...common}><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></svg>);
    case "check":
      return (<svg {...common}><path d="m5 12 5 5 9-10" /></svg>);
    case "copy":
      return (<svg {...common}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></svg>);
    case "menu":
      return (<svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
    case "close":
      return (<svg {...common}><path d="M6 6l12 12M18 6 6 18" /></svg>);
    case "link":
      return (<svg {...common}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>);
  }
}
