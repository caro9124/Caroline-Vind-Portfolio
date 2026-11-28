"use client";

import { useCallback, useEffect, useState } from "react";

type Crop = { x: number; y: number; w: number; h: number };
type Shot = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  crop?: Crop;
};

/*
 * Click any photo or film on the site (anything marked data-zoom by MediaFrame) to see it larger,
 * then arrow through its neighbours: the other frames in the same list or [data-gallery].
 * Mounted once in the root layout; it listens on the document, so pages need no wiring.
 */
export default function Lightbox() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [index, setIndex] = useState(0);
  const open = shots.length > 0;

  const close = useCallback(() => setShots([]), []);
  const step = useCallback((d: number) => setIndex((i) => (i + d + shots.length) % shots.length), [shots.length]);

  useEffect(() => {
    const read = (el: HTMLElement): Shot => ({
      type: el.dataset.zoom === "video" ? "video" : "image",
      src: el.dataset.src!,
      poster: el.dataset.poster,
      alt: el.dataset.alt ?? "",
      width: Number(el.dataset.width) || undefined,
      height: Number(el.dataset.height) || undefined,
      crop: el.dataset.crop ? (JSON.parse(el.dataset.crop) as Crop) : undefined,
      caption:
        el.closest("figure")?.dataset.caption ?? el.closest("figure")?.querySelector("figcaption")?.textContent ?? "",
    });
    const openFrom = (el: HTMLElement) => {
      const group = el.closest<HTMLElement>("[data-gallery]") ?? el.closest("ul");
      // A frame outside any gallery or list opens on its own.
      const all = group ? [...group.querySelectorAll<HTMLElement>("[data-zoom]")] : [el];
      setShots(all.map(read));
      setIndex(Math.max(0, all.indexOf(el)));
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-zoom]");
      if (!el) return;
      e.preventDefault();
      openFrom(el);
    };
    const onKey = (e: KeyboardEvent) => {
      const el = (e.target as HTMLElement).closest?.<HTMLElement>("[data-zoom]");
      if (el && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openFrom(el);
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  if (!open) return null;
  const shot = shots[index];
  const many = shots.length > 1;
  const button =
    "flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 bg-paper text-[18px] transition-colors duration-200 hover:bg-blush";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption || shot.alt}
      className="fixed inset-0 z-[100] flex flex-col bg-paper/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex items-center justify-between px-6 py-4 text-[10px] uppercase tracking-[0.04em] md:px-10">
        <span className="tabular-nums">{many ? `${index + 1} / ${shots.length}` : ""}</span>
        <button type="button" onClick={close} className="font-medium underline-offset-4 hover:underline" autoFocus>
          Close ✕
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 [container-type:size] md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
        {shot.type === "video" ? (
          <LightboxVideo key={shot.src} shot={shot} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- the full-size original, shown as-is
          <img key={shot.src} src={shot.src} alt={shot.alt} className="h-full max-h-full w-auto max-w-full object-contain" />
        )}
        {many && (
          <>
            <button type="button" aria-label="Previous" onClick={() => step(-1)} className={`${button} absolute left-3 top-1/2 -translate-y-1/2 md:left-8`}>
              ←
            </button>
            <button type="button" aria-label="Next" onClick={() => step(1)} className={`${button} absolute right-3 top-1/2 -translate-y-1/2 md:right-8`}>
              →
            </button>
          </>
        )}
      </div>

      <p className="min-h-[3rem] px-6 py-4 text-center text-[11px] italic">{shot.caption}</p>
    </div>
  );
}

/**
 * A film in the viewer, cropped exactly like it is on the page (so screen recordings never show
 * the browser bar or tabs), and as large as the screen allows.
 */
function LightboxVideo({ shot }: { shot: Shot }) {
  const c = shot.crop ?? { x: 0, y: 0, w: 1, h: 1 };
  const aspect = shot.width && shot.height ? (shot.width * c.w) / (shot.height * c.h) : 9 / 16;
  return (
    <div
      className="relative overflow-hidden"
      style={{ aspectRatio: aspect, width: `min(100cqw, ${aspect} * 100cqh)` }}
    >
      <video
        src={shot.src}
        poster={shot.poster}
        autoPlay
        muted
        loop
        playsInline
        aria-label={shot.alt}
        className="absolute max-w-none"
        style={{
          width: `${100 / c.w}%`,
          height: `${100 / c.h}%`,
          left: `${(-100 * c.x) / c.w}%`,
          top: `${(-100 * c.y) / c.h}%`,
          objectFit: "fill",
        }}
      />
    </div>
  );
}
