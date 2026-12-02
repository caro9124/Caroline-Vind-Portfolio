import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import HandUnderline from "@/components/HandUnderline";
import Keywords from "@/components/Keywords";
import SiteNav from "@/components/SiteNav";
import Lookbooks from "@/components/pieces/Lookbook";
import { MediaFrame, SyncedVideos } from "@/components/pieces/PiecesMedia";
import { Card, Chapter, Intro, RunningHeader, Stat } from "@/components/case/CaseLayout";
import { pieces, type Slot } from "@/content/pieces";
import { projectNumber, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "PIECES Internship — Caroline Vind",
  description: pieces.intro,
};

/*
 * The PIECES internship as a long, chaptered case study: one chapter per channel (webshop, graphics,
 * newsletters, Instagram, shoots, reels), each with its own numbers and real material.
 */
export default function PiecesPage() {
  const index = projects.findIndex((p) => p.slug === pieces.slug);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: "Period", value: pieces.period },
    { label: "Company", value: pieces.company },
    { label: "Role", value: pieces.role },
    { label: "Channels", value: pieces.channels },
  ];

  const chapters = [
    { id: "calendar", label: "Content calendar" },
    { id: "webshop", label: "Webshop" },
    { id: "figma", label: "Mockups & graphics" },
    { id: "newsletters", label: "Newsletters" },
    { id: "instagram", label: "Instagram" },
    { id: "shoots", label: "Shoots & styling" },
    { id: "digicam", label: "Digicam" },
    { id: "reopening", label: "Store re-opening" },
    { id: "reels", label: "Reels & ads" },
  ];
  const num = (id: string) => String(chapters.findIndex((c) => c.id === id) + 1).padStart(2, "0");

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
          <h1 className="mt-3 text-[clamp(3rem,10vw,9rem)] italic leading-[0.86] tracking-[-0.045em]">{pieces.name}</h1>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="text-[10px] uppercase tracking-[0.04em]">{pieces.focus}</p>
            <p className="rotate-[-3deg] font-script text-[1.5rem] leading-none">{pieces.note}</p>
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
              <Keywords text={pieces.intro} />
            </p>
            <div className="mt-8 border-l-2 border-blush pl-4">
              <p className="text-[10px] italic">(Objective)</p>
              <p className="mt-2 text-[12px] leading-[1.5]">
                <Keywords text={pieces.idea} />
              </p>
            </div>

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

          <figure>
            <div className="rotate-[0.4deg]">
              <MediaFrame item={pieces.hero} sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
            <figcaption className="mt-3 text-[10px] italic">{pieces.hero.caption}</figcaption>
          </figure>
        </div>

        {/* Results */}
        <section aria-labelledby="results-heading" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="results-heading" left="Results" right="In numbers" />
          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3">
            {pieces.results.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </ul>
          <p className="mt-10 max-w-xl text-[10px] italic text-ink/60">{pieces.resultsNote}</p>
        </section>

        {/* Content calendar */}
        <Chapter id="calendar" number={num("calendar")} label="Content calendar" platform={pieces.calendar.platform}>
          <Intro title={pieces.calendar.title} text={pieces.calendar.text} points={pieces.calendar.points} />
          <figure data-wide className="mt-14">
            <div className="bg-white p-2 shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)] md:p-4">
              <MediaFrame item={pieces.calendar.image} sizes="100vw" />
            </div>
            <figcaption className="mt-3 text-[10px] italic">{pieces.calendar.image.caption}</figcaption>
          </figure>
        </Chapter>

        {/* Webshop */}
        <Chapter id="webshop" number={num("webshop")} label="Webshop" platform={pieces.webshop.platform}>
          <Intro title={pieces.webshop.title} text={pieces.webshop.text} points={pieces.webshop.points} />
          {/* Before / after: the webshop as it was, next to Caroline's autumn theme. */}
          <div data-gallery className="mt-14 grid items-start gap-10 md:grid-cols-2 md:gap-10">
            <figure>
              <p className="text-[10px] font-medium uppercase tracking-[0.04em]">Before</p>
              <div className="mt-3 opacity-90 shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]">
                <MediaFrame item={pieces.webshop.before} sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <figcaption className="mt-3 text-[10px] italic">{pieces.webshop.before.caption}</figcaption>
            </figure>
            <figure>
              <p className="text-[10px] font-medium uppercase tracking-[0.04em]">After</p>
              <div className="mt-3 shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]">
                <MediaFrame item={pieces.webshop.desktop} sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
              <figcaption className="mt-3 text-[10px] italic">{pieces.webshop.desktop.caption}</figcaption>
            </figure>
          </div>
          <ul className="mt-14 grid grid-cols-2 items-end gap-6 md:grid-cols-4 md:gap-10">
            {pieces.webshop.mobile.map((m, i) => (
              <Card key={i} item={m} tilt={[-1, 0.8, -0.5, 0.6][i]} sizes="(min-width: 768px) 30vw, 50vw" phone={m.type === "video" && m.height > m.width * 1.5} />
            ))}
          </ul>

          {/* A custom block built with Shopify's AI: desktop next to phone. */}
          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">{pieces.webshop.shopTheLook.title}</h3>
          <p className="mt-3 max-w-[460px] text-[12px] leading-[1.45]">{pieces.webshop.shopTheLook.text}</p>
          <ul className="mt-5 max-w-[460px] space-y-1.5 text-[12px] leading-[1.45]">
            {pieces.webshop.shopTheLook.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span aria-hidden>·</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div data-gallery className="mt-8 grid items-end gap-8 md:grid-cols-[1fr_minmax(0,240px)] md:gap-12">
            <figure>
              <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]">
                <MediaFrame item={pieces.webshop.shopTheLook.desktop} sizes="(min-width: 768px) 60vw, 100vw" />
              </div>
              <figcaption className="mt-3 text-[10px] italic">{pieces.webshop.shopTheLook.desktop.caption}</figcaption>
            </figure>
            <figure className="mx-auto w-[62%] md:w-full">
              <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]">
                <MediaFrame item={pieces.webshop.shopTheLook.mobile} sizes="(min-width: 768px) 240px, 62vw" />
              </div>
              <figcaption className="mt-3 text-[10px] italic">{pieces.webshop.shopTheLook.mobile.caption}</figcaption>
            </figure>
          </div>

          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">{pieces.webshop.themesTitle}</h3>
          <p className="mt-3 max-w-[420px] text-[12px] leading-[1.45]">{pieces.webshop.themesText}</p>
          <ul className="mt-8 grid items-start gap-6 md:grid-cols-2 md:gap-10">
            {pieces.webshop.themes.map((t, i) => (
              <Card key={i} item={t} sizes="(min-width: 768px) 45vw, 100vw" />
            ))}
          </ul>
        </Chapter>

        {/* 02 Figma */}
        <Chapter id="figma" number={num("figma")} label="Mockups & graphics" platform={pieces.figma.platform}>
          <Intro title={pieces.figma.title} text={pieces.figma.text} />
          <figure data-wide className="mx-auto mt-14 max-w-[1100px]">
            <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_16px_40px_-18px_rgba(0,0,0,0.3)]">
              <MediaFrame item={pieces.figma.board} sizes="(min-width: 1024px) 1100px, 100vw" />
            </div>
            <figcaption className="mt-3 text-[10px] italic">{pieces.figma.board.caption}</figcaption>
          </figure>
          <ul className="mt-12 grid grid-cols-2 items-start gap-6 md:grid-cols-3 md:gap-10">
            {pieces.figma.items.map((t, i) => (
              <Card
                key={i}
                item={t}
                tilt={[-0.8, 0.6, -0.4][i % 3]}
                sizes={t.height > t.width ? "(min-width: 768px) 12vw, 24vw" : "(min-width: 768px) 30vw, 50vw"}
                figureClassName={t.height > t.width ? "mx-auto w-[48%] md:w-[38%]" : ""}
              />
            ))}
          </ul>
          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">from graphic to newsletter</h3>
          <p className="mt-3 max-w-[440px] text-[12px] leading-[1.45]">
            One campaign graphic, built into a full newsletter layout in Figma: hero, copy, product, shop buttons and category tiles.
          </p>
          <ul data-gallery className="mt-8 flex items-start gap-6 md:gap-12">
            <li className="w-[58%] max-w-[420px]">
              <figure style={{ transform: "rotate(-0.6deg)" }}>
                <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]">
                  <MediaFrame item={pieces.figma.layout.graphic} sizes="(min-width: 768px) 420px, 58vw" />
                </div>
                <figcaption className="mt-3 text-[10px] italic">{pieces.figma.layout.graphic.caption}</figcaption>
              </figure>
            </li>
            <li aria-hidden="true" className="hidden self-center font-script text-[1.6rem] md:block">→</li>
            <li className="w-[30%] max-w-[230px]">
              <figure style={{ transform: "rotate(0.5deg)" }}>
                <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]">
                  <MediaFrame item={pieces.figma.layout.newsletter} sizes="(min-width: 768px) 230px, 30vw" />
                </div>
                <figcaption className="mt-3 text-[10px] italic">{pieces.figma.layout.newsletter.caption}</figcaption>
              </figure>
            </li>
          </ul>

          <ul data-gallery className="mt-14 flex items-start gap-5 md:gap-12">
            <li className="w-[48%] max-w-[380px]">
              <figure style={{ transform: "rotate(-0.5deg)" }}>
                <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]">
                  <MediaFrame item={pieces.figma.giftGuide.graphic} sizes="(min-width: 768px) 380px, 48vw" />
                </div>
                <figcaption className="mt-3 text-[10px] italic">{pieces.figma.giftGuide.graphic.caption}</figcaption>
              </figure>
            </li>
            <li aria-hidden="true" className="hidden self-center font-script text-[1.6rem] md:block">→</li>
            <li className="w-[48%] max-w-[380px]">
              <figure style={{ transform: "rotate(0.5deg)" }}>
                <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]">
                  <MediaFrame item={pieces.figma.giftGuide.newsletter} sizes="(min-width: 768px) 380px, 48vw" />
                </div>
                <figcaption className="mt-3 text-[10px] italic">{pieces.figma.giftGuide.newsletter.caption}</figcaption>
              </figure>
            </li>
          </ul>

          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">desktop landing pages</h3>
          <p className="mt-3 max-w-[440px] text-[12px] leading-[1.45]">
            Hero banners for the webshop’s desktop landing pages, pairing looks from our own shoots.
          </p>
          <ul className="mt-8 grid items-start gap-6 md:grid-cols-3 md:gap-8">
            {pieces.figma.landing.map((t, i) => (
              <Card key={i} item={t} tilt={[-0.5, 0.4, -0.3][i]} sizes="(min-width: 768px) 30vw, 100vw" shadow />
            ))}
          </ul>

          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">newsletter tiles</h3>
          <p className="mt-3 max-w-[440px] text-[12px] leading-[1.45]">
            Clickable category tiles built on photos from our own shoots, so the newsletters looked like the feed.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:gap-5 lg:grid-cols-6">
            {pieces.figma.tiles.map((t, i) => (
              <Card key={i} item={t} tilt={[-1, 0.8, -0.5, 1, -0.7, 0.5, -0.9][i % 7]} sizes="(min-width: 1024px) 15vw, 30vw" shadow />
            ))}
          </ul>
          <h3 className="mt-20 font-brush text-[16px] lowercase tracking-[0.02em]">product blocks</h3>
          <p className="mt-3 max-w-[440px] text-[12px] leading-[1.45]">
            Product grids and gift guides, laid out in Figma and dropped straight into Klaviyo.
          </p>
          <ul className="mt-8 grid grid-cols-2 items-start gap-5 md:grid-cols-3 md:gap-8 lg:grid-cols-5">
            {pieces.figma.grids.map((t, i) => (
              <Card key={i} item={t} tilt={[0.6, -0.5, 0.4, -0.7, 0.5][i]} sizes="(min-width: 1024px) 18vw, 45vw" shadow />
            ))}
          </ul>
        </Chapter>

        {/* 03 Newsletters */}
        <Chapter id="newsletters" number={num("newsletters")} label="Newsletters" platform={pieces.newsletters.platform}>
          <Intro title={pieces.newsletters.title} text={pieces.newsletters.text} points={pieces.newsletters.points} />
          <SyncedVideos>
            <ul className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
              {pieces.newsletters.items.map((n, i) => (
                <Card key={i} item={n} tilt={[-0.6, 0.5, -0.3][i % 3]} sizes="(min-width: 768px) 30vw, 100vw" shadow />
              ))}
            </ul>
          </SyncedVideos>

          <BeforeAfter
            title="Newsletters, before and after"
            before={pieces.newsletters.beforeAfter.before}
            after={pieces.newsletters.beforeAfter.after}
          />
        </Chapter>

        {/* 04 Instagram */}
        <Chapter id="instagram" number={num("instagram")} label="Instagram" platform={pieces.instagram.platform}>
          <Intro title={pieces.instagram.title} text={pieces.instagram.text} points={pieces.instagram.points} />
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-[3vw]">
            <Feed {...pieces.instagram.before} tilt={-1.5} />
            <ul className="order-last space-y-6 lg:order-none">
              {pieces.instagramStats.map((s) => (
                <li key={s.label} className="border-b border-ink/15 pb-4">
                  <p className="text-[clamp(2rem,3.6vw,3rem)] italic leading-none tracking-[-0.04em] tabular-nums">{s.value}</p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.04em]">{s.label}</p>
                  <p className="text-[10px] italic text-ink/60">{s.detail}</p>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {pieces.instagram.after.map((f, i) => (
                <Feed key={f.src} {...f} tilt={i ? -0.8 : 1.2} />
              ))}
            </div>
          </div>
          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">stories</h3>
          <p className="mt-3 max-w-[420px] text-[12px] leading-[1.45]">Daily stories, from campaign launches to the store opening, straight from the account.</p>
          <ul className="mt-8 grid grid-cols-2 items-end gap-5 md:max-w-4xl md:grid-cols-4 md:gap-8">
            {pieces.instagram.stories.map((m, i) => (
              <Card key={i} item={m} tilt={[-0.6, 0.8, -0.5, 0.6][i]} sizes="(min-width: 768px) 20vw, 45vw" phone />
            ))}
          </ul>
        </Chapter>

        {/* 05 Shoots */}
        <Chapter id="shoots" number={num("shoots")} label="Shoots & styling" platform={pieces.shoots.platform}>
          <Intro title={pieces.shoots.title} text={pieces.shoots.text} points={pieces.shoots.points} />
          <div className="mt-14">
            <Lookbooks books={pieces.shoots.lookbooks} />
          </div>

          <h3 className="mt-24 font-brush text-[16px] lowercase tracking-[0.02em]">{pieces.styled.title}</h3>
          <p className="mt-3 max-w-[420px] text-[12px] leading-[1.45]">{pieces.styled.text}</p>
          {pieces.styled.groups.map((g, gi) => (
            <div key={g.label} className="mt-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.04em]">{g.label}</p>
              <ul className={`mt-6 grid grid-cols-2 gap-5 md:gap-8 ${g.photos.length > 4 ? "md:grid-cols-3 lg:grid-cols-6" : "md:grid-cols-4"}`}>
                {g.photos.map((p, i) => (
                  <Card key={p.src} item={p} tilt={[-1, 0.7, -0.4, 0.9, -0.6, 0.4][(i + gi) % 6]} sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 50vw" />
                ))}
              </ul>
            </div>
          ))}
        </Chapter>

        {/* 06 Digicam */}
        <Chapter id="digicam" number={num("digicam")} label="Digicam" platform={pieces.digicam.platform}>
          <Intro title={pieces.digicam.title} text={pieces.digicam.text} />
          <ul className="mt-14 columns-2 gap-5 md:columns-3 md:gap-8">
            {pieces.digicam.items.map((d, i) => (
              <li key={i} className="mb-8 break-inside-avoid">
                <figure style={{ transform: `rotate(${[-0.8, 0.6, -0.4, 0.9, -0.6, 0.4][i % 6]}deg)` }}>
                  <MediaFrame item={d} sizes="(min-width: 768px) 30vw, 50vw" />
                  <figcaption className="mt-2 text-[10px] italic">{d.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Chapter>

        {/* Store re-opening */}
        <Chapter id="reopening" number={num("reopening")} label="Store re-opening" platform={pieces.reopening.platform}>
          <Intro title={pieces.reopening.title} text={pieces.reopening.text} points={pieces.reopening.points} />
          <ul className="mt-14 columns-2 gap-5 md:columns-3 md:gap-8">
            {pieces.reopening.items.map((d, i) => (
              <li key={i} className="mb-8 break-inside-avoid">
                <figure style={{ transform: `rotate(${[0.6, -0.8, 0.4, -0.5, 0.9, -0.4, 0.6][i % 7]}deg)` }}>
                  <MediaFrame item={d} sizes="(min-width: 768px) 30vw, 50vw" />
                  <figcaption className="mt-2 text-[10px] italic">{d.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Chapter>

        {/* Reels */}
        <Chapter id="reels" number={num("reels")} label="Reels & ads" platform={pieces.reels.platform}>
          <Intro title={pieces.reels.title} text={pieces.reels.text} />
          <ReelRow label="Organic" note="for the feed" items={pieces.reels.organic} />
          <ReelRow label="Paid social · Meta ads" note="tighter, text-led" items={pieces.reels.paid} />

        </Chapter>

        {/* Tools */}
        <section aria-labelledby="tools-heading" className="mt-28 lg:mt-[18vh]">
          <RunningHeader id="tools-heading" left="Tools" right="What I worked in" />
          <ul className="mt-8 flex flex-wrap gap-2">
            {pieces.tools.map((t, i) => (
              <li key={t} className={`px-3 py-1.5 text-[11px] ${i < 5 ? "bg-blush font-medium" : "border border-ink/25"}`}>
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

/* ---------- Pieces of the layout ---------- */

function ReelRow({ label, note, items }: { label?: string; note?: string; items: Slot[] }) {
  return (
    <div className="mt-14">
      {label && (
        <p className="flex items-baseline gap-4 text-[10px] font-medium uppercase tracking-[0.04em]">
          {label}
          {note && <span className="rotate-[-2deg] font-script text-[1.2rem] normal-case tracking-normal">{note}</span>}
        </p>
      )}
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-6">
        {items.map((r, i) => (
          <Card key={i} item={r} tilt={[-0.8, 0.6, -0.4, 0.8, -0.6, 0.4][i % 6]} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw" />
        ))}
      </ul>
    </div>
  );
}

function BeforeAfter({ title, before, after }: { title: string; before: Slot[]; after: Slot[] }) {
  return (
    <div className="mt-24">
      <h3 className="font-brush text-[16px] lowercase tracking-[0.02em]">{title}</h3>
      <SyncedVideos className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
        {[
          { label: "Before", note: "before my internship", items: before, tilt: -0.8 },
          { label: "After", note: "mine", items: after, tilt: 0.6 },
        ].map((s) => (
          <div key={s.label}>
            <p className="mb-5 flex items-end gap-3">
              <span
                className={`px-2.5 pb-1 pt-0.5 text-[clamp(1.6rem,2.6vw,2.4rem)] italic leading-none tracking-[-0.035em] ${
                  s.label === "Before" ? "border border-ink/30 text-ink/70" : "bg-blush"
                }`}
              >
                {s.label}
              </span>
              <span className="rotate-[-2deg] pb-1 font-script text-[1.3rem]">{s.note}</span>
            </p>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {s.items.map((item, i) => (
                <figure key={i} style={{ transform: `rotate(${i ? -s.tilt : s.tilt}deg)` }}>
                  <div className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]">
                    <MediaFrame item={item} sizes="(min-width: 768px) 22vw, 50vw" />
                  </div>
                  <figcaption className="mt-3 text-[10px] italic">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </SyncedVideos>
    </div>
  );
}

function Feed({
  src,
  width,
  height,
  alt,
  label,
  sub,
  tilt,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  sub: string;
  tilt: number;
}) {
  return (
    <figure className="mx-auto w-full max-w-[300px]" style={{ transform: `rotate(${tilt}deg)` }}>
      <p className="mb-4 flex items-end justify-between gap-3">
        <span
          className={`px-2.5 pb-1 pt-0.5 text-[clamp(1.6rem,2.6vw,2.4rem)] italic leading-none tracking-[-0.035em] ${
            label === "Before" ? "border border-ink/30 text-ink/70" : "bg-blush"
          }`}
        >
          {label}
        </span>
        <span className="pb-1 text-[10px] italic">{sub}</span>
      </p>
      <div className="overflow-hidden rounded-[26px] border-[6px] border-ink">
        <Image src={src} alt={alt} width={width} height={height} sizes="300px" className="h-auto w-full" />
      </div>
    </figure>
  );
}
