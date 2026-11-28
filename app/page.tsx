import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import HeroIntro from "@/components/HeroIntro";
import Collage from "@/components/Collage";
import Keywords from "@/components/Keywords";
import WorkSections from "@/components/WorkSections";
import InPractice from "@/components/InPractice";
import ProcessJourney from "@/components/ProcessJourney";
import { desktopJourney, mobileJourney } from "@/components/processDrawing";
import StipplePortrait from "@/components/StipplePortrait";
import { practice, practiceIntro } from "@/content/practice";
import { aboutTeaser, closing, collage, highlights, processStages } from "@/content/site";
import { contact } from "@/content/contact";

const closingLinks = [
  { label: "Brief me →", detail: "a two-minute form", href: "/contact" },
  { label: `Email ↗`, detail: contact.email, href: `mailto:${contact.email}`, external: true },
  { label: "LinkedIn ↗", detail: "caroline-vind", href: contact.linkedin, external: true },
  { label: "Download CV ↓", detail: "one page, PDF", href: "/files/Caroline-Vind-CV.pdf", download: true },
];

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative min-h-svh px-6 pb-20 pt-32 md:px-10 md:pt-40 lg:px-[4.5vw] lg:pb-0 lg:pt-[28vh]">
          <HeroIntro />
          <Collage
            items={collage}
            className="mx-auto mt-20 w-full max-w-md md:ml-auto md:mr-0 md:mt-12 md:w-[60%] md:max-w-none lg:absolute lg:right-[14vw] lg:top-[30vh] lg:mt-0 lg:w-[min(34vw,60vh)]"
          />
        </section>

        {/* The strongest result from each piece of work, up front; each one opens where it's shown. */}
        <section aria-labelledby="highlights-heading" className="px-6 pb-8 pt-10 md:px-10 lg:px-[4.5vw] lg:pt-[8vh]">
          <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-3 text-[10px]">
            <h2 id="highlights-heading" className="font-medium uppercase tracking-[0.04em]">
              In numbers
            </h2>
            <p className="italic">all organic</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
            {highlights.map((h) => (
              <li key={h.label}>
                <Link href={h.href} className="group block outline-none">
                  <p className="text-[clamp(2.5rem,5.5vw,5rem)] italic leading-[0.85] tracking-[-0.05em] tabular-nums transition-transform duration-300 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:translate-x-0!">
                    {h.value}
                  </p>
                  <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.04em]">
                    <span className="bg-[linear-gradient(var(--color-blush),var(--color-blush))] bg-[length:0%_100%] bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_100%]">
                      {h.label}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[10px] italic text-ink/60">{h.detail} →</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="selected-work" className="px-6 pb-32 pt-16 md:px-10 lg:px-[4.5vw]">
          <div className="flex max-w-5xl items-baseline justify-between gap-6">
            <h2
              id="selected-work"
              className="text-[clamp(2.75rem,7vw,5.5rem)] italic leading-[0.9] tracking-[-0.035em]"
            >
              Selected work
            </h2>
            <Link
              href="/work"
              className="shrink-0 text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
            >
              All work →
            </Link>
          </div>
          <WorkSections />
        </section>

        {/*
          The portrait develops out of the page. From tablet up the section is a tall scroll track with a
          sticky panel, so the whole figure stays in view while it forms; on phones it simply scrolls past.
        */}
        <section aria-labelledby="about-teaser" data-stipple-track className="relative md:h-[170vh]">
          <div className="flex flex-col gap-16 px-6 pb-32 pt-24 md:sticky md:top-0 md:h-svh md:flex-row md:items-center md:justify-between md:px-10 md:py-0 lg:px-[4.5vw]">
            <div className="max-w-[280px]">
              <p className="text-[10px] italic">({aboutTeaser.label})</p>
              <h2
                id="about-teaser"
                className="mt-4 text-[clamp(2rem,4vw,3.5rem)] italic leading-[0.95] tracking-[-0.03em]"
              >
                {aboutTeaser.heading}
              </h2>
              <p className="mt-6 text-[11px] leading-[1.35]">
                <Keywords text={aboutTeaser.body} />
              </p>
              <Link
                href={aboutTeaser.href}
                className="mt-6 inline-block text-[10px] font-medium uppercase tracking-[0.04em] underline-offset-4 transition-opacity duration-300 hover:underline hover:opacity-60"
              >
                {aboutTeaser.linkLabel} →
              </Link>
            </div>

            <StipplePortrait className="ml-auto h-[85svh] max-h-[760px] md:mr-[6vw] md:h-[92svh] md:max-h-none lg:mr-[14vw]" />
          </div>
        </section>

        {/* Experiences outside the project work, kept apart from it: an archive of things learned by doing. */}
        <section id="in-practice" aria-labelledby="in-practice-heading" className="px-6 pb-40 pt-16 md:px-10 lg:px-[4.5vw]">
          <p className="text-[10px] italic">(In practice)</p>
          <h2
            id="in-practice-heading"
            className="mt-4 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] italic leading-[0.9] tracking-[-0.035em]"
          >
            {practiceIntro}
          </h2>
          <InPractice entries={practice} />
        </section>
        {/*
          How an idea travels: one pen line draws each stage as you scroll, pauses while its words
          appear, then carries on, zig-zagging down the page into an arrow at the work below.
        */}
        <section aria-labelledby="process-heading" className="px-6 pt-24 md:px-10 lg:px-[4.5vw] lg:pt-[14vh]">
          <h2 id="process-heading" className="text-[10px] italic">
            (How I work)
          </h2>
          <ProcessJourney journey={desktopJourney} copy={processStages} className="mt-10 hidden md:block" />
          <ProcessJourney journey={mobileJourney} copy={processStages} className="mt-10 md:hidden" />
        </section>

        {/* The end of the page: the drawn arrow above lands here, on an invitation to get in touch. */}
        <section aria-labelledby="closing-heading" className="px-6 pb-28 pt-10 md:px-10 lg:px-[4.5vw] lg:pb-36">
          <div className="border-t border-ink pt-3 text-[10px] italic">({closing.label})</div>
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[6vw]">
            <div className="relative">
              <h2 id="closing-heading" className="text-[clamp(3rem,8.5vw,8rem)] italic leading-[0.88] tracking-[-0.045em]">
                {closing.heading}
              </h2>
              <p aria-hidden="true" className="mt-6 rotate-[-3deg] font-script text-[1.6rem] leading-none md:absolute md:-top-10 md:right-0 md:mt-0">
                ↓ {closing.note}
              </p>
            </div>
            <ul className="border-t border-ink/15 text-[11px] font-medium uppercase tracking-[0.04em]">
              {closingLinks.map((l) => (
                <li key={l.label} className="border-b border-ink/15">
                  <a
                    href={l.href}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.download ? { download: "" } : {})}
                    className="group flex items-baseline justify-between gap-4 py-4 outline-none transition-colors duration-200 hover:bg-blush/50 focus-visible:bg-blush/50"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">{l.label}</span>
                    <span className="text-[10px] font-normal normal-case italic tracking-normal opacity-60">{l.detail}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
