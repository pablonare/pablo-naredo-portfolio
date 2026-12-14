"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";
import { Icon } from "./ui";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-line bg-white/90 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className={`font-display text-lg font-bold tracking-tight transition-colors ${solid ? "text-ink" : "text-white"}`}>
          {profile.shortName}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  active === n.id
                    ? solid
                      ? "bg-oxford/5 text-oxford"
                      : "bg-white/10 text-white"
                    : solid
                      ? "text-muted hover:text-ink"
                      : "text-white/70 hover:text-white"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={profile.cv}
          download
          className={`hidden items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors lg:inline-flex ${
            solid ? "bg-oxford text-white hover:bg-oxford-soft" : "bg-white text-oxford hover:bg-white/90"
          }`}
        >
          <Icon name="download" className="h-4 w-4" /> CV
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? "text-ink" : "text-white"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </nav>

      <div id="mobile-menu" className={`lg:hidden ${open ? "block" : "hidden"} h-[calc(100dvh-4rem)] bg-white px-5 pb-10`}>
        <ul className="flex flex-col pt-4">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-semibold text-ink"
              >
                {n.label}
                <Icon name="arrow" className="h-5 w-5 text-accent" />
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.cv} download className="mt-8 inline-flex items-center gap-2 rounded-full bg-oxford px-5 py-3 font-semibold text-white">
          <Icon name="download" className="h-4 w-4" /> Download CV
        </a>
      </div>
    </header>
  );
}
