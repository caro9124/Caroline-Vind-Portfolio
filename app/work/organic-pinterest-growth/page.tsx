import type { Metadata } from "next";
import Link from "next/link";
import HandUnderline from "@/components/HandUnderline";
import Keywords from "@/components/Keywords";
import SiteNav from "@/components/SiteNav";
import { MediaFrame } from "@/components/pieces/PiecesMedia";
import { Card, Chapter, Intro, RunningHeader, Stat } from "@/components/case/CaseLayout";
import { pinterest } from "@/content/pinterest";
import { projectNumber, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Organic Pinterest Growth — Caroline Vind",
  description: pinterest.intro,
};

const shadow = "shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]";

/*
 * Organic Pinterest growth as a chaptered case study, in the same style as PIECES and VIA:
 * the breakout pin first, then the account as a whole, the newer pins that took off, and why it works.
 */
export default function PinterestPage() {
  const index = projects.findIndex((p) => p.slug === pinterest.slug);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Year", value: pinterest.period },
    { label: "Channel", value: pinterest.channel },
    { label: "Content", value: pinterest.format },
    { label: "Paid", value: pinterest.distribution },
  ];

  const chapters = [
    { id: "breakout", label: "The breakout pin" },
    { id: "account", label: "The whole account" },
    { id: "top-pins", label: "Pins that took off" },
    { id: "why", label: "Why it works" },
    { id: "analytics", label: "Analytics" },
  ];
  const num = (id: string) => String(chapters.findIndex((c) => c.id === id) + 1).padStart(2, "0");
  const { account, topPins } = pinterest;

  return (
    <>
      <SiteNav />
      <main className="px-6 pb-24 pt-32 md:px-10 md:pt-[22vh] lg:px-[4.5vw]">
        <Link
          href="/work"
          className="text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
        >
          ← All work
        </Link>

        {/* Header */}
        <header className="animate-rise mt-10">
          <p className="text-[10px] italic tabular-nums">({projectNumber(index)})</p>
          <h1 className="mt-3 text-[clamp(3rem,10vw,9rem)] italic leading-[0.86] tracking-[-0.045em]">{pinterest.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-[10px] uppercase tracking-[0.04em]">{pinterest.focus}</p>
            <p className="rotate-[-3deg] font-script text-[1.5rem] leading-none">{pinterest.note}</p>
          </div>
        </header>

        <div className="mt-16 grid gap-14 lg:mt-[12vh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw]">
          <div className="max-w-[440px]">
            <dl className="border-t border-ink/15">
              {facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-ink/15 py-2.5 text-[11px]">
                  <dt className="text-[10px] uppercase tracking-[0.04em]">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-[clamp(1.15rem,1.7vw,1.45rem)] italic leading-[1.3] tracking-[-0.01em]">
              <Keywords text={pinterest.intro} />
            </p>
            <a
              href={pinterest.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
            >
              {pinterest.link.label} ↗
            </a>

            <nav aria-label="Chapters" className="mt-12">
              <p className="text-[10px] italic">(Contents)</p>
              <ol className="mt-3">
                {chapters.map((c, i) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-1 text-[11px] outline-none">
                      <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{c.label}</span>
                      <span aria-hidden="true" className="mb-[3px] flex-1 border-b border-dotted border-ink/40" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* The account at a glance: one big number, set like a poster. */}
          <div className="relative self-start border-t border-ink pt-6">
            <p className="text-[10px] italic">(The account · {account.range})</p>
            <p className="mt-6 text-[clamp(4.5rem,13vw,12rem)] italic leading-[0.8] tracking-[-0.06em] tabular-nums">
              {account.stats[0].value}
            </p>
            <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.04em]">organic impressions across my pins</p>
            <p className="absolute right-0 top-[38%] rotate-[-6deg] bg-blush px-3 py-1.5 font-script text-[1.4rem] leading-none md:text-[1.7rem]">
              not just one pin
            </p>
            <ul className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/15 pt-6">
              {account.stats.slice(1).map((s) => (
                <li key={s.label}>
                  <p className="text-[clamp(1.6rem,3vw,2.6rem)] italic leading-none tracking-[-0.04em] tabular-nums">{s.value}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.04em]">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 01 — The breakout pin */}
        <Chapter id="breakout" number={num("breakout")} label="The breakout pin" platform="All time">
          <div className="mt-10 grid items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw]">
            <figure className="mx-auto w-full max-w-[420px] lg:mx-0">
              <div className={`print-grain rotate-[-0.8deg] ${shadow}`}>
                <MediaFrame item={pinterest.cover} sizes="(min-width: 1024px) 30vw, 90vw" />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-[10px] italic">
                <a href={pinterest.pinLink.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {pinterest.pinLink.label} ↗
                </a>
                <span className="rotate-[-3deg] font-script text-[1.2rem] not-italic">10M+ and counting</span>
              </figcaption>
            </figure>

            <div>
              <h3 className="text-[clamp(2.25rem,5vw,4.5rem)] italic leading-[0.92] tracking-[-0.04em]">{pinterest.breakout.title}</h3>
              <p className="mt-6 max-w-[460px] text-[13px] leading-[1.55]">
                <Keywords text={pinterest.breakout.text} />
              </p>
              <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12">
                {pinterest.results.map((s) => (
                  <Stat key={s.label} {...s} />
                ))}
              </ul>
              <ul className="mt-12 border-t border-ink/15">
                {pinterest.breakout.points.map((p) => (
                  <li key={p} className="border-b border-ink/15 py-3 text-[clamp(1rem,1.5vw,1.25rem)] italic leading-snug tracking-[-0.01em]">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Chapter>

        {/* 02 — The whole account */}
        <Chapter id="account" number={num("account")} label="The whole account" platform="Pinterest Analytics">
          <Intro title={pinterest.spread.title} text={pinterest.spread.text} />
          <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
            {account.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </ul>

          <h3 className="mt-20 font-brush text-[clamp(1.6rem,2.6vw,2.4rem)] leading-none">period by period</h3>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-t border-ink text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.04em]">
                  <th className="py-3 font-medium">Period</th>
                  <th className="py-3 text-right font-medium">Impressions</th>
                  <th className="py-3 text-right font-medium">Engagements</th>
                  <th className="py-3 text-right font-medium">Pin clicks</th>
                  <th className="py-3 text-right font-medium">Saves</th>
                </tr>
              </thead>
              <tbody>
                {account.periods.map((p, i) => {
                  const total = i === account.periods.length - 1;
                  return (
                    <tr
                      key={p.label}
                      className={`border-t border-ink/15 tabular-nums transition-colors duration-200 hover:bg-blush/40 ${total ? "bg-blush/60" : ""}`}
                    >
                      <td className="py-3 pr-4 text-[11px]">{p.label}</td>
                      <td className="py-3 text-right text-[clamp(1.1rem,1.8vw,1.6rem)] italic tracking-[-0.02em]">{p.impressions}</td>
                      <td className="py-3 text-right text-[clamp(1.1rem,1.8vw,1.6rem)] italic tracking-[-0.02em]">{p.engagements}</td>
                      <td className="py-3 text-right text-[clamp(1.1rem,1.8vw,1.6rem)] italic tracking-[-0.02em]">{p.clicks}</td>
                      <td className="py-3 text-right text-[clamp(1.1rem,1.8vw,1.6rem)] italic tracking-[-0.02em]">{p.saves}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-xl text-[10px] italic text-ink/60">
            Organic only, pins I created. Pinterest keeps two years of analytics, so the breakout pin’s first months fall outside this window.
          </p>
        </Chapter>

        {/* 03 — Pins that took off */}
        <Chapter id="top-pins" number={num("top-pins")} label="Pins that took off" platform={topPins.range}>
          <Intro title={topPins.title} text={topPins.text} />
          <ol className="mt-14 grid grid-cols-2 items-start gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
            {topPins.pins.map((p, i) => (
              <li key={p.href} className={i % 2 ? "lg:mt-16" : ""}>
                <figure data-caption={`${p.impressions} impressions · ${p.image.type === "image" ? p.image.alt : ""}`}>
                  <div className={`overflow-hidden rounded-[14px] ${shadow}`} style={{ rotate: `${[-1.2, 0.8, -0.6, 1.1, -0.9, 0.6][i]}deg` }}>
                    <MediaFrame item={p.image} sizes="(min-width: 1024px) 15vw, (min-width: 768px) 30vw, 45vw" />
                  </div>
                  <figcaption className="mt-5">
                    <span className="text-[10px] italic tabular-nums">({String(i + 1).padStart(2, "0")})</span>
                    <p className="mt-1 text-[clamp(1.6rem,2.6vw,2.4rem)] italic leading-none tracking-[-0.045em] tabular-nums">{p.impressions}</p>
                    <p className="mt-1.5 text-[10px] uppercase tracking-[0.04em]">impressions</p>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 opacity-60 transition-opacity hover:underline hover:opacity-100"
                    >
                      View pin ↗
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 04 — Why it works */}
        <Chapter id="why" number={num("why")} label="Why it works" platform="Strategy">
          <Intro title={pinterest.why.title} text={pinterest.why.text} points={pinterest.why.points} />
        </Chapter>

        {/* 05 — Analytics */}
        <Chapter id="analytics" number={num("analytics")} label="Analytics" platform="Pinterest Analytics">
          <Intro title={pinterest.proof.title} text={pinterest.proof.text} />
          <ul className="mt-14 grid items-start gap-8 md:grid-cols-2 md:gap-10">
            {pinterest.proof.items.map((m, i) => (
              <Card key={i} item={m} tilt={[-0.6, 0.5][i]} sizes="(min-width: 768px) 45vw, 100vw" shadow />
            ))}
          </ul>
        </Chapter>

        <section aria-labelledby="pin-insight" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="pin-insight" left="Key insight" right="The takeaway" />
          <blockquote className="mt-10 max-w-5xl text-[clamp(2rem,4.6vw,4rem)] italic leading-[1] tracking-[-0.035em]">
            “<Keywords text={pinterest.insight} />”
          </blockquote>
        </section>

        <section aria-labelledby="pin-tools" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="pin-tools" left="Tools" right="What I worked in" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {pinterest.tools.map((t, i) => (
              <li key={t} className={`px-3 py-1.5 text-[11px] ${i < 2 ? "bg-blush font-medium" : "border border-ink/25"}`}>
                {t}
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label="Next project" className="mt-32 border-t border-ink/15 pt-6 lg:mt-[22vh]">
          <p className="text-[10px] uppercase tracking-[0.04em]">Next project</p>
          <Link href={`/work/${next.slug}`} className="group mt-4 inline-block">
            <span className="relative inline-block text-[clamp(2rem,5vw,4rem)] italic leading-none tracking-[-0.03em] transition-transform duration-300 ease-out group-hover:translate-x-[5px] motion-reduce:translate-x-0!">
              {next.name}
              <HandUnderline />
            </span>
          </Link>
        </nav>
      </main>
    </>
  );
}
