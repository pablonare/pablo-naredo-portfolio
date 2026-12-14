"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { Icon, Reveal, SectionHeading } from "./ui";

/**
 * The form works without a backend: it opens the visitor's email client with the
 * message pre-filled. To receive messages directly, point `onSubmit` at a form
 * service (Formspree, Resend via a route handler, etc.).
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the address is visible on screen */
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  const field =
    "w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-white/40 transition focus:border-accent-soft focus:bg-white/[0.1] focus:outline-none";

  return (
    <section id="contact" className="bg-oxford-deep py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading kicker="Contact" title="Let's build something that works better." intro="Open to engineering, automation and software roles. The fastest way to reach me is by email." dark />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-4 hover:text-accent-soft">
                <Icon name="mail" className="h-6 w-6 flex-none text-accent-soft" />
                <span className="min-w-0">
                  <span className="block text-sm text-white/55">Email</span>
                  <span className="block break-all font-semibold">{profile.email}</span>
                </span>
              </a>
              <button type="button" onClick={copyEmail} className="grid h-11 w-11 flex-none place-items-center rounded-full border border-white/15 transition hover:bg-white/10" aria-label="Copy email address">
                <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
              </button>
            </div>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/30">
              <Icon name="linkedin" className="h-6 w-6 flex-none text-accent-soft" />
              <span>
                <span className="block text-sm text-white/55">LinkedIn</span>
                <span className="block font-semibold">linkedin.com/in/pablonaredo</span>
              </span>
            </a>
            {profile.otherLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/30">
                <Icon name="link" className="h-6 w-6 flex-none text-accent-soft" />
                <span className="font-semibold">{l.label}</span>
              </a>
            ))}
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <Icon name="pin" className="mt-0.5 h-6 w-6 flex-none text-accent-soft" />
              <span>
                <span className="block font-semibold">{profile.location}</span>
                <span className="block text-white/60">{profile.workRights}</span>
              </span>
            </div>
            <a href={profile.cv} download className="group mt-2 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-white transition hover:bg-accent-soft">
              <Icon name="download" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download CV (PDF)
            </a>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8" aria-label="Contact form">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm text-white/70">Name</span>
                  <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm text-white/70">Email</span>
                  <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm text-white/70">Message</span>
                <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Tell me about the role or project…" />
              </label>
              <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white font-semibold text-oxford transition hover:bg-white/90 sm:w-auto sm:px-8">
                Send message <Icon name="arrow" className="h-4 w-4" />
              </button>
              <p className="mt-4 text-sm text-white/55" role="status" aria-live="polite">
                {status === "opened"
                  ? `Your email app should open with the message ready. If it doesn't, write to ${profile.email}.`
                  : "Opens your email app with the message ready to send."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-oxford-deep text-white/55">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 border-t border-white/10 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="hover:text-white">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          <a href="#top" className="hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
