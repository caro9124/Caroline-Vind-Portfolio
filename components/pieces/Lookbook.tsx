"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Page = { src: string; width: number; height: number; alt: string };

/*
 * Click through a Canva shoot plan like a lookbook: one slide at a time on a desk-toned stage.
 * Landscape pages fill a slide; consecutive portrait pages (the outfit line-ups) open as a spread.
 * Arrows, a click on either half, the arrow keys, or a swipe.
 */
/** Several shoot plans, with a quiet switch between them. Each one keeps its own page. */
export default function Lookbooks({ books }: { books: { title: string; pages: Page[] }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      {books.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Shoot plans">
          {books.map((b, i) => (
            <button
              key={b.title}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`px-3 py-1.5 text-[11px] transition-colors duration-300 ${
                active === i ? "bg-ink text-paper" : "border border-ink/25 hover:bg-blush"
              }`}
            >
              {b.title.split(" · ").slice(1).join(" · ")}
            </button>
          ))}
        </div>
      )}
      <Lookbook key={books[active].title} pages={books[active].pages} title={books[active].title} />
    </div>
  );
}

function Lookbook({ pages, title }: { pages: Page[]; title: string }) {
  const slides = useMemo(() => {
    const out: Page[][] = [];
    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      const next = pages[i + 1];
      const portrait = p.height > p.width;
      if (portrait && i > 0 && next && next.height > next.width) {
        out.push([p, next]);
        i++;
      } else {
        out.push([p]);
      }
    }
    return out;
  }, [pages]);

  const [index, setIndex] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const go = (step: 1 | -1) => setIndex((i) => Math.min(slides.length - 1, Math.max(0, i + step)));

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  const slide = slides[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <figure
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-roledescription="carousel"
      aria-label={title}
      className="outline-none"
    >
      <div
        className="relative aspect-[16/10] w-full select-none overflow-hidden bg-[#e9e4db] md:aspect-[16/9]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div className="absolute inset-[4%] flex items-center justify-center gap-[1.5%]">
          {slide.map((p) => (
            <div
              key={p.src}
              className="relative h-full shadow-[0_1px_3px_rgba(0,0,0,0.08),0_12px_30px_-14px_rgba(0,0,0,0.3)]"
              style={{ aspectRatio: `${p.width} / ${p.height}`, maxWidth: slide.length > 1 ? "49%" : "100%" }}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="bg-white object-contain" />
            </div>
          ))}
        </div>

        {/* Click either half to turn. */}
        <button
          type="button"
          aria-label="Previous page"
          onClick={() => go(-1)}
          disabled={index === 0}
          className="absolute inset-y-0 left-0 w-1/2 cursor-w-resize disabled:cursor-default"
        />
        <button
          type="button"
          aria-label="Next page"
          onClick={() => go(1)}
          disabled={index === slides.length - 1}
          className="absolute inset-y-0 right-0 w-1/2 cursor-e-resize disabled:cursor-default"
        />
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-4 text-[10px]">
        <span className="italic">{title}</span>
        <span className="flex items-center gap-5 font-medium uppercase tracking-[0.04em]">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} className="transition-opacity hover:opacity-60 disabled:opacity-25">
            ← Prev
          </button>
          <span aria-live="polite" className="tabular-nums">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index === slides.length - 1}
            className="transition-opacity hover:opacity-60 disabled:opacity-25"
          >
            Next →
          </button>
        </span>
      </figcaption>

      {/* Preload the next slide so turning feels instant. */}
      <div aria-hidden="true" className="hidden">
        {slides[index + 1]?.map((p) => (
          <Image key={p.src} src={p.src} alt="" width={p.width} height={p.height} sizes="45vw" />
        ))}
      </div>
    </figure>
  );
}
