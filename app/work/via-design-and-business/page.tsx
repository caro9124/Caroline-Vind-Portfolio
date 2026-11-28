import type { Metadata } from "next";
import Link from "next/link";
import CoverArt from "@/components/CoverArt";
import HandUnderline from "@/components/HandUnderline";
import Keywords from "@/components/Keywords";
import SiteNav from "@/components/SiteNav";
import { Card, Chapter, Intro, RunningHeader, Stat } from "@/components/case/CaseLayout";
import { projectNumber, projects } from "@/content/projects";
import { via } from "@/content/via";

export const metadata: Metadata = {
  title: "VIA Design & Business — Caroline Vind",
  description: via.intro,
};

/* The VIA student job as a case study, in the same chaptered style as the PIECES internship. */
export default function ViaPage() {
  const index = projects.findIndex((p) => p.slug === via.slug);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Period", value: via.period },
    { label: "Company", value: via.company },
    { label: "Role", value: via.role },
    { label: "Channel", value: via.channels },
  ];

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

        <header className="animate-rise mt-10">
          <p className="text-[10px] italic tabular-nums">({projectNumber(index)})</p>
          <h1 className="mt-3 text-[clamp(3rem,10vw,9rem)] italic leading-[0.86] tracking-[-0.045em]">{via.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-[10px] uppercase tracking-[0.04em]">{via.focus}</p>
            <p className="rotate-[-3deg] font-script text-[1.5rem] leading-none">{via.note}</p>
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
              <Keywords text={via.intro} />
            </p>
            <a
              href={via.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
            >
              {via.link.label} ↗
            </a>
          </div>

          <figure className="mx-auto w-full max-w-[460px] lg:mx-0">
            <div
              role="img"
              aria-label="Caroline with a VIA lanyard"
              className="print-grain relative aspect-[3/4] w-full rotate-[0.6deg] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]"
            >
              <CoverArt art="via" />
            </div>
          </figure>
        </div>

        <section aria-labelledby="via-results" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="via-results" left="Results" right="In numbers" />
          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
            {via.results.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </ul>
        </section>

        <Chapter id="approach" number="01" label="Approach" platform="Content strategy">
          <Intro title={via.approach.title} text={via.approach.text} points={via.approach.points} />
        </Chapter>

        <Chapter id="account" number="02" label="The account" platform="Instagram">
          <Intro title={via.account.title} text={via.account.text} />
          <ul className="mt-14 grid grid-cols-2 items-start gap-6 md:grid-cols-4 md:gap-10">
            {via.account.items.map((m, i) => (
              <Card key={i} item={m} tilt={[-1, 0.7, -0.5, 0.9][i]} sizes="(min-width: 768px) 24vw, 50vw" shadow />
            ))}
          </ul>
        </Chapter>

        <Chapter id="reels" number="03" label="Reels" platform="CapCut">
          <Intro title={via.reels.title} text={via.reels.text} />
          <ul className="mt-14 grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {via.reels.items.map((m, i) => (
              <Card key={i} item={m} tilt={[-0.8, 0.6, -0.5, 0.9, -0.4, 0.7][i % 6]} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw" />
            ))}
          </ul>
        </Chapter>

        <Chapter id="events" number="04" label="Events" platform="On location">
          <Intro title={via.events.title} text={via.events.text} />
          {via.events.groups.map((g) => (
            <div key={g.name} className="mt-16">
              <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 pb-2">
                <h4 className="text-[clamp(1.4rem,2.4vw,2rem)] italic leading-none tracking-[-0.02em]">{g.name}</h4>
                <p className="text-[10px] uppercase tracking-[0.04em] tabular-nums">{g.date}</p>
              </div>
              <ul className="mt-8 grid grid-cols-2 items-start gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-10">
                {g.items.map((m, i) => (
                  <Card key={i} item={m} tilt={[-0.8, 0.6, -0.4, 0.9, -0.6][i % 5]} sizes="(min-width: 768px) 22vw, 50vw" shadow />
                ))}
              </ul>
            </div>
          ))}
        </Chapter>

        <section aria-labelledby="via-tools" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="via-tools" left="Tools" right="What I worked in" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {via.tools.map((t, i) => (
              <li key={t} className={`px-3 py-1.5 text-[11px] ${i % 3 === 0 ? "bg-blush" : "border border-ink/25"}`}>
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
