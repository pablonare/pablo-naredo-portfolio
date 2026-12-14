import { profile, route } from "@/data/profile";
import { Icon } from "./ui";

/** Blueprint illustration of the three worlds in Pablo's work: BIM software, mechanical design, solar field work. */
function Blueprint() {
  const stations = [0, 1, 2, 3, 4, 5];
  const panels = Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 - r }, (_, c) => ({ r, c })));
  return (
    <svg viewBox="0 0 600 560" className="h-full w-full" role="img" aria-label="Line drawing of a pipe profile, a suspension wishbone and a solar panel array">
      <defs>
        <linearGradient id="sun" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ff4d8d" stopOpacity=".9" />
          <stop offset="1" stopColor="#e0115f" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Pipe profile — Civil 3D */}
        <path className="draw" d="M20 120 C 70 95, 110 135, 160 112 S 250 80, 300 104" />
        <path className="draw" d="M20 170 L 300 150" stroke="rgba(255,255,255,.9)" strokeWidth="5" />
        <path d="M20 170 L 300 150" stroke="#0b1f4b" strokeWidth="2" />
        {stations.map((s) => {
          const x = 20 + s * 56;
          const y = 170 - s * 4;
          return (
            <g key={s}>
              <line x1={x} y1={y + 10} x2={x} y2={y + 20} />
              <text x={x} y={y + 34} fill="rgba(255,255,255,.45)" stroke="none" fontSize="10" textAnchor="middle" fontFamily="inherit">
                0+{String(s * 50).padStart(3, "0")}
              </text>
              <line x1={x} y1={y - 6} x2={x} y2={x === 20 ? 120 : 100 + ((s * 13) % 20)} strokeDasharray="2 4" stroke="rgba(255,255,255,.25)" />
            </g>
          );
        })}
        <text x="20" y="62" fill="rgba(255,255,255,.75)" stroke="none" fontSize="13" fontWeight="600">Pipe profile · Civil 3D API</text>

        {/* Suspension wishbone — CATIA V5 */}
        <g transform="translate(40 268)">
          <path className="draw" d="M0 20 L 170 52 L 0 92 Z" />
          <path d="M0 108 L 170 66" />
          <path className="draw" d="M170 30 L 200 30 L 210 90 L 178 92 Z" stroke="rgba(255,255,255,.8)" />
          <circle cx="0" cy="20" r="7" />
          <circle cx="0" cy="92" r="7" />
          <circle cx="170" cy="52" r="6" fill="#0b1f4b" />
          <circle cx="0" cy="108" r="5" />
          <text x="0" y="-8" fill="rgba(255,255,255,.75)" stroke="none" fontSize="13" fontWeight="600">Suspension · CATIA V5</text>
        </g>

        {/* Sun + PV array — Taupō */}
        <circle cx="520" cy="408" r="26" fill="url(#sun)" stroke="none" />
        {panels.map((row) =>
          row.map(({ r, c }) => {
            const y = 540 - r * 34;
            const w = 64 - r * 6;
            const x = 40 + r * 26 + c * (w + 8);
            const skew = 14 - r * 2;
            return <path key={`${r}-${c}`} d={`M${x} ${y} L${x + w} ${y} L${x + w + skew} ${y - 22} L${x + skew} ${y - 22} Z`} stroke="rgba(255,255,255,.6)" />;
          }),
        )}
        <text x="40" y="408" fill="rgba(255,255,255,.75)" stroke="none" fontSize="13" fontWeight="600">Utility-scale PV · Taupō</text>

        {/* Connecting route */}
        <path className="draw" d="M300 104 C 380 160, 290 250, 250 300 S 330 420, 520 408" stroke="#ff4d8d" strokeWidth="2" strokeDasharray="6 7" />
        <circle cx="300" cy="104" r="4" fill="#ff4d8d" stroke="none" />
        <circle cx="520" cy="408" r="4" fill="#fff" stroke="none" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="blueprint relative overflow-hidden bg-oxford text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-oxford-soft/60 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1240px] items-center gap-10 px-5 pb-16 pt-28 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-24">
        <div className="rise">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            {profile.role}
          </p>
          <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98] font-extrabold tracking-tight">
            Pablo Naredo
            <span className="block text-white/55">Bernardos</span>
          </h1>
          <p className="mt-7 max-w-xl font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug font-semibold text-white">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#experience" className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-white transition hover:bg-accent-soft">
              Explore my journey
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition hover:border-white hover:bg-white/5">
              Get in touch
            </a>
          </div>

          <ol className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/60" aria-label="Career route">
            {route.map((r, i) => (
              <li key={r.place} className="flex items-center gap-3">
                <span>
                  <span className="font-semibold text-white">{r.place}</span>, {r.country}
                </span>
                {i < route.length - 1 && <span className="h-px w-6 bg-accent-soft" aria-hidden />}
              </li>
            ))}
          </ol>
        </div>

        <div className="rise relative mx-auto aspect-[600/560] w-full max-w-[600px]" style={{ animationDelay: "150ms" }}>
          <Blueprint />
          {/* Photo slot — set profile.photo in src/data/profile.ts */}
          <figure className="absolute right-[2%] top-[4%] w-[40%] rotate-2 rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/30 backdrop-blur-sm transition-transform duration-500 hover:rotate-0">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="aspect-[4/5] w-full rounded-xl object-cover" />
            ) : (
              <div className="grid aspect-[4/5] w-full place-items-center rounded-xl bg-gradient-to-br from-oxford-soft to-oxford-deep">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white/90">
                  PN<span className="text-accent-soft">.</span>
                </span>
              </div>
            )}
            <figcaption className="px-1 pb-1 pt-2 text-xs text-white/70">Based in {profile.location}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
