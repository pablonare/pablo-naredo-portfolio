import { about, education, experience, projects, recommendation, skills } from "@/data/profile";
import { Reveal, SectionHeading } from "./ui";

const wrap = "mx-auto max-w-[1240px] px-5 md:px-8";

/* ---------------------------------- About ---------------------------------- */
export function About() {
  const figures = [
    { value: "3", label: "countries worked in — Spain, New Zealand, Australia" },
    { value: "3", label: "languages — Spanish, English, Portuguese" },
    { value: "4", label: "roles across design, software and site work" },
  ];
  return (
    <section id="about" className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading kicker="About me" title="Where engineering meets software — and the job site." />
        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="space-y-5 text-[17px] leading-[1.75] text-ink/80">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
          <div className="space-y-4">
            {about.strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="group rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-oxford/30 hover:shadow-lg hover:shadow-oxford/5">
                  <h3 className="font-display text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {figures.map((f) => (
            <div key={f.label} className="bg-paper p-7">
              <p className="font-display text-5xl font-extrabold text-oxford">
                {f.value}
                <span className="text-accent">.</span>
              </p>
              <p className="mt-2 text-muted">{f.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- Experience ------------------------------- */
export function Experience() {
  return (
    <section id="experience" className="bg-paper py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading
          kicker="Experience"
          title="From race-car suspension to BIM software and solar farms."
          intro="A path across mechanical design, software for engineering and on-site execution — in Spain and New Zealand."
        />
        <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-line md:before:left-[calc(11rem+7px)]">
          {experience.map((job, i) => (
            <li key={job.company} className="relative grid gap-3 pl-9 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0">
              <span
                className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-[3px] border-paper md:left-[11rem] ${job.featured ? "bg-accent" : "bg-oxford"}`}
                aria-hidden
              />
              <div className="pt-6 md:pr-10 md:text-right">
                <p className="font-display font-bold text-ink">{job.period}</p>
                <p className="text-sm text-muted">{job.location}</p>
              </div>
              <Reveal delay={i * 60} className="md:pl-10">
                <article
                  className={`rounded-2xl border bg-white p-6 transition hover:shadow-xl hover:shadow-oxford/5 md:p-8 ${
                    job.featured ? "border-oxford/25 ring-1 ring-oxford/10" : "border-line"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-ink">{job.role}</h3>
                      <p className="mt-1 font-semibold text-oxford">{job.company}</p>
                    </div>
                    {job.featured && <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">Highlighted in recommendation</span>}
                  </div>
                  <p className="mt-4 text-muted">{job.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-ink/85">
                        <span className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {job.tags.map((t) => (
                      <li key={t} className="rounded-full bg-paper px-3 py-1 text-sm text-ink/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------- Projects -------------------------------- */
export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading kicker="Projects & achievements" title="Work that shipped." intro="Documented projects from my roles, with what they set out to do and what came of them." />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-oxford/10">
                <div className="blueprint relative bg-oxford p-7 text-white">
                  <p className="text-sm text-white/60">{p.context}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight font-bold">{p.name}</h3>
                  <p className="mt-3 text-white/75">{p.description}</p>
                </div>
                <dl className="flex flex-1 flex-col gap-5 p-7">
                  <div>
                    <dt className="text-sm font-semibold text-oxford">Objective</dt>
                    <dd className="mt-1 leading-relaxed text-ink/80">{p.goal}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-oxford">My role</dt>
                    <dd className="mt-1 leading-relaxed text-ink/80">{p.role}</dd>
                  </div>
                  {p.result && (
                    <div className="rounded-xl bg-accent/[0.07] p-4">
                      <dt className="text-sm font-semibold text-accent">Result</dt>
                      <dd className="mt-1 font-semibold text-ink">{p.result}</dd>
                    </div>
                  )}
                  <div className="mt-auto pt-2">
                    <dt className="sr-only">Tools</dt>
                    <dd className="flex flex-wrap gap-2">
                      {p.tools.map((t) => (
                        <span key={t} className="rounded-full border border-line px-3 py-1 text-sm text-ink/75">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Skills --------------------------------- */
export function Skills() {
  return (
    <section id="skills" className="bg-paper py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading kicker="Skills" title="A toolkit that spans CAD, code and the field." />
        <Reveal className="mb-10 rounded-2xl bg-oxford p-7 text-white md:p-9">
          <p className="text-sm text-white/60">Core strengths</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {skills.core.map((s) => (
              <li key={s} className="rounded-full bg-white/10 px-4 py-2 font-display text-lg font-semibold transition hover:bg-accent">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 70} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-lg font-bold text-ink">{g.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-ink/80">
                      <span className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full bg-oxford/40" aria-hidden />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {skills.languages.map((l) => (
              <div key={l.name} className="bg-white p-6">
                <p className="font-display text-2xl font-bold text-ink">{l.name}</p>
                <p className="mt-1 text-muted">{l.level}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- Education -------------------------------- */
export function Education() {
  const d = education.degree;
  return (
    <section id="education" className="py-24 md:py-32">
      <div className={wrap}>
        <SectionHeading kicker="Education" title="Engineering foundations, sharpened with data and code." />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-8 md:p-10">
              <div>
                <p className="font-semibold text-accent">{d.period}</p>
                <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.25rem)] leading-tight font-bold text-ink">{d.title}</h3>
                <p className="mt-3 text-lg text-oxford">{d.school}</p>
                <p className="text-muted">{d.place}</p>
              </div>
              <p className="mt-8 inline-flex w-fit rounded-full bg-paper px-4 py-2 font-medium text-ink/80">{d.note}</p>
            </article>
          </Reveal>
          <div className="space-y-6">
            {education.courses.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <article className="rounded-2xl border border-line bg-white p-6 transition hover:border-oxford/30">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-bold text-ink">{c.title}</h3>
                    <span className="flex-none text-sm text-muted">{c.period}</span>
                  </div>
                  <p className="mt-1 text-oxford">{c.school}</p>
                  <p className="mt-2 text-muted">{c.detail}</p>
                </article>
              </Reveal>
            ))}
            <Reveal>
              <div className="rounded-2xl bg-paper p-6">
                <h3 className="font-display font-bold text-ink">Certificates & licences</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {education.certificates.map((c) => (
                    <li key={c} className="rounded-full bg-white px-3 py-1 text-sm text-ink/80">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Recommendation ----------------------------- */
export function Recommendation() {
  const r = recommendation;
  return (
    <section id="recommendation" className="blueprint relative overflow-hidden bg-oxford py-24 text-white md:py-32">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl" aria-hidden />
      <div className={`${wrap} relative`}>
        <SectionHeading kicker="Recommendation" title="In the words of my supervisor." dark />
        <Reveal>
          <figure className="max-w-4xl">
            <svg viewBox="0 0 48 36" className="h-10 w-12 text-accent-soft" fill="currentColor" aria-hidden>
              <path d="M0 36V20C0 8 6 1 18 0v7c-6 1-9 5-9 11h9v18H0Zm30 0V20c0-12 6-19 18-20v7c-6 1-9 5-9 11h9v18H30Z" />
            </svg>
            <blockquote className="mt-6 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.2] font-semibold">“{r.lead}”</blockquote>
          </figure>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {r.quotes.map((q, i) => (
            <Reveal key={q} delay={i * 90} className="h-full">
              <blockquote className="h-full rounded-2xl border border-white/10 bg-white/[0.06] p-6 leading-relaxed text-white/85 backdrop-blur-sm transition hover:bg-white/[0.1]">
                “{q}”
              </blockquote>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-white font-display text-lg font-bold text-oxford" aria-hidden>
              CR
            </span>
            <div>
              <p className="font-display text-lg font-bold">{r.author}</p>
              <p className="text-white/70">{r.title}</p>
              <p className="text-white/70">
                {r.org} · {r.date}
              </p>
            </div>
          </div>
          <ul className="flex max-w-xl flex-wrap gap-2 md:justify-end" aria-label="Qualities highlighted in the letter">
            {r.qualities.map((q) => (
              <li key={q} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/85">
                {q}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-8 text-sm text-white/55">Full letter available on request.</p>
      </div>
    </section>
  );
}
