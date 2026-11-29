import Link from "next/link";
import CoverArt from "@/components/CoverArt";
import HandUnderline from "@/components/HandUnderline";
import Keywords from "@/components/Keywords";
import SiteNav from "@/components/SiteNav";
import { MediaFrame } from "@/components/pieces/PiecesMedia";
import { Card, Chapter, Intro, RunningHeader, Stat } from "@/components/case/CaseLayout";
import type { Slot } from "@/content/pieces";
import { projectNumber, projects } from "@/content/projects";

/*
 * A data-driven case study in the same chaptered style as PIECES, VIA and Pinterest: header and
 * facts, a contents list, numbered chapters (intro, stats, media, extras) and a closing takeaway.
 * Used for the concept projects (Sunday Syndrome, Lululemon x The Ordinary).
 */

export type CaseChapter = {
  id: string;
  label: string;
  platform: string;
  title: string;
  text: string;
  points?: string[];
  stats?: { value: string; label: string; detail: string }[];
  /** Colour swatches (hex), shown as a row of chips. */
  palette?: { hex: string; name: string }[];
  /** Numbered steps (a user flow or a timeline). */
  steps?: { title: string; text?: string }[];
  stepsTitle?: string;
  /** Short lines set large, like pull quotes. */
  quotes?: string[];
  media?: Slot[];
  /** Media columns on desktop (default 3). Tall media gets narrower prints automatically. */
  columns?: 2 | 3 | 4;
};

export type CaseData = {
  slug: string;
  name: string;
  focus: string;
  note: string;
  facts: { label: string; value: string }[];
  intro: string;
  link?: { label: string; href: string };
  /** The big poster number beside the intro (optional). */
  poster?: { label: string; value: string; caption: string; stamp?: string };
  chapters: CaseChapter[];
  insight: string;
  tools: string[];
};

const shadow = "shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]";
const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4" } as const;

export default function CaseStudy({ data }: { data: CaseData }) {
  const index = projects.findIndex((p) => p.slug === data.slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const num = (i: number) => String(i + 1).padStart(2, "0");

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
          <h1 className="mt-3 text-[clamp(3rem,10vw,9rem)] italic leading-[0.86] tracking-[-0.045em]">{data.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-[10px] uppercase tracking-[0.04em]">{data.focus}</p>
            <p className="rotate-[-3deg] font-script text-[1.5rem] leading-none">{data.note}</p>
          </div>
        </header>

        <div className="mt-16 grid gap-14 lg:mt-[12vh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw]">
          <div className="max-w-[440px]">
            <dl className="border-t border-ink/15">
              {data.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-ink/15 py-2.5 text-[11px]">
                  <dt className="text-[10px] uppercase tracking-[0.04em]">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-[clamp(1.15rem,1.7vw,1.45rem)] italic leading-[1.3] tracking-[-0.01em]">
              <Keywords text={data.intro} />
            </p>
            {data.link && (
              <a
                href={data.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
              >
                {data.link.label} ↗
              </a>
            )}
            <nav aria-label="Chapters" className="mt-12">
              <p className="text-[10px] italic">(Contents)</p>
              <ol className="mt-3">
                {data.chapters.map((c, i) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-1 text-[11px] outline-none">
                      <span className="tabular-nums">{num(i)}</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{c.label}</span>
                      <span aria-hidden="true" className="mb-[3px] flex-1 border-b border-dotted border-ink/40" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* The project at a glance: its cover as a loose print, with an optional poster figure. */}
          <div className="relative self-start">
            <figure
              className={`print-grain relative ml-auto w-full ${
                project.cover.height / project.cover.width > 1.2 ? "max-w-[380px]" : "max-w-[640px]"
              } ${shadow}`}
              style={{ transform: `rotate(${project.preview.rotate * 0.6}deg)` }}
            >
              {project.coverArt ? (
                <div role="img" aria-label={project.cover.alt} className="relative w-full" style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}>
                  <CoverArt art={project.coverArt} />
                </div>
              ) : (
                <MediaFrame
                  item={{ type: "image", src: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt, caption: "" }}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              )}
            </figure>
            {data.poster && (
              <div className="mt-10 border-t border-ink pt-5 lg:ml-auto lg:max-w-[640px]">
                <p className="text-[10px] italic">({data.poster.label})</p>
                <p className="mt-3 text-[clamp(3rem,8vw,7rem)] italic leading-[0.85] tracking-[-0.05em] tabular-nums">{data.poster.value}</p>
                <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.04em]">{data.poster.caption}</p>
                {data.poster.stamp && (
                  <p className="mt-4 inline-block rotate-[-4deg] bg-blush px-3 py-1.5 font-script text-[1.4rem] leading-none">{data.poster.stamp}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {data.chapters.map((c, i) => (
          <Chapter key={c.id} id={c.id} number={num(i)} label={c.label} platform={c.platform}>
            <Intro title={c.title} text={c.text} points={c.points} />

            {c.stats && (
              <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-4">
                {c.stats.map((s) => (
                  <Stat key={s.label} {...s} />
                ))}
              </ul>
            )}

            {c.palette && (
              <ul className="mt-14 flex flex-wrap gap-6">
                {c.palette.map((p) => (
                  <li key={p.hex} className="w-[88px]">
                    <div className="h-[88px] w-[88px] rounded-full border border-ink/15" style={{ background: p.hex }} />
                    <p className="mt-2 text-[10px] uppercase tracking-[0.04em]">{p.name}</p>
                    <p className="text-[10px] italic tabular-nums text-ink/60">{p.hex}</p>
                  </li>
                ))}
              </ul>
            )}

            {c.steps && (
              <div className="mt-14">
                {c.stepsTitle && <h4 className="font-brush text-[clamp(1.4rem,2.2vw,2rem)] leading-none">{c.stepsTitle}</h4>}
                <ol className={`mt-6 grid border-t border-ink/15 ${c.steps.length > 4 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
                  {c.steps.map((s, k) => (
                    <li key={s.title} className="border-b border-ink/15 py-4 pr-4 transition-colors duration-200 hover:bg-blush/40 md:border-b-0 md:border-r md:px-4 md:first:pl-0 md:last:border-r-0">
                      <span className="text-[10px] italic tabular-nums">{num(k)}</span>
                      <p className="mt-2 text-[clamp(1rem,1.4vw,1.2rem)] italic leading-snug tracking-[-0.01em]">{s.title}</p>
                      {s.text && <p className="mt-1.5 text-[11px] leading-[1.45]">{s.text}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {c.quotes && (
              <ul className="mt-14 border-t border-ink/15">
                {c.quotes.map((q) => (
                  <li key={q} className="border-b border-ink/15 py-5 text-[clamp(1.6rem,3.4vw,3rem)] italic leading-[1] tracking-[-0.035em]">
                    “{q}”
                  </li>
                ))}
              </ul>
            )}

            {c.media && (
              <ul data-gallery className={`mt-14 grid grid-cols-2 items-start gap-6 md:gap-10 ${cols[c.columns ?? 3]}`}>
                {c.media.map((m, k) => (
                  <Card
                    key={k}
                    item={m}
                    tilt={[-0.8, 0.6, -0.4, 0.9, -0.6, 0.5][k % 6]}
                    sizes="(min-width: 768px) 30vw, 50vw"
                    shadow
                    phone={m.type === "video" && m.height > m.width * 1.4}
                  />
                ))}
              </ul>
            )}
          </Chapter>
        ))}

        <section aria-labelledby={`${data.slug}-insight`} className="mt-28 lg:mt-[18vh]">
          <RunningHeader id={`${data.slug}-insight`} left="Key insight" right="The takeaway" />
          <blockquote className="mt-10 max-w-5xl text-[clamp(2rem,4.6vw,4rem)] italic leading-[1] tracking-[-0.035em]">
            “<Keywords text={data.insight} />”
          </blockquote>
        </section>

        <section aria-labelledby={`${data.slug}-tools`} className="mt-28 lg:mt-[18vh]">
          <RunningHeader id={`${data.slug}-tools`} left="Tools" right="What I worked in" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {data.tools.map((t, i) => (
              <li key={t} className={`px-3 py-1.5 text-[11px] ${i % 3 === 0 ? "bg-blush font-medium" : "border border-ink/25"}`}>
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
