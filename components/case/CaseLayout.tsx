import type { ReactNode } from "react";
import Keywords from "@/components/Keywords";
import { MediaFrame } from "@/components/pieces/PiecesMedia";
import type { Slot } from "@/content/pieces";

/*
 * Shared building blocks for the long case-study pages (PIECES, VIA): running headers, numbered
 * chapters, a title-and-points intro, big result figures and tilted media cards.
 */

export function RunningHeader({ id, left, right }: { id?: string; left: string; right: string }) {
  return (
    <header className="flex items-baseline justify-between gap-6 border-t border-ink pt-3 text-[10px]">
      <h2 id={id} className="font-medium uppercase tracking-[0.04em]">
        {left}
      </h2>
      <p className="italic">{right}</p>
    </header>
  );
}

export function Chapter({
  id,
  number,
  label,
  platform,
  children,
}: {
  id: string;
  number: string;
  label: string;
  platform: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-28 scroll-mt-10 lg:mt-[18vh]">
      <header className="flex items-baseline justify-between gap-6 border-t border-ink pt-3 text-[10px]">
        <h2 id={`${id}-heading`} className="font-medium uppercase tracking-[0.04em]">
          <span className="tabular-nums">{number}</span> <span className="mx-1">—</span> {label}
        </h2>
        <p className="italic">{platform}</p>
      </header>
      {children}
    </section>
  );
}

export function Intro({ title, text, points }: { title: string; text: string; points?: string[] }) {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[6vw]">
      <div>
        <h3 className="text-[clamp(2.25rem,5vw,4.5rem)] italic leading-[0.92] tracking-[-0.04em]">{title}</h3>
        <p className="mt-6 max-w-[420px] text-[13px] leading-[1.55]">
          <Keywords text={text} />
        </p>
      </div>
      {points && (
        <ul className="self-end border-t border-ink/15">
          {points.map((p) => (
            <li key={p} className="border-b border-ink/15 py-3 text-[clamp(1rem,1.5vw,1.25rem)] italic leading-snug tracking-[-0.01em]">
              {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Stat({ value, label, detail }: { value: string; label: string; detail: string }) {
  return (
    <li>
      <p className="text-[clamp(2.75rem,6vw,5.5rem)] italic leading-[0.85] tracking-[-0.05em] tabular-nums">{value}</p>
      <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.04em]">{label}</p>
      <p className="mt-0.5 text-[10px] italic text-ink/60">{detail}</p>
    </li>
  );
}

export function Card({
  item,
  sizes,
  tilt = 0,
  phone = false,
  shadow = false,
  figureClassName = "",
}: {
  item: Slot;
  sizes: string;
  tilt?: number;
  phone?: boolean;
  shadow?: boolean;
  /** Extra classes on the figure, e.g. to narrow a tall image so it doesn't stretch its row. */
  figureClassName?: string;
}) {
  return (
    <li>
      <figure className={figureClassName} style={{ transform: `rotate(${tilt}deg)` }}>
        <div
          className={`overflow-hidden ${phone ? "rounded-[22px] border-[5px] border-ink" : ""} ${
            shadow ? "shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-16px_rgba(0,0,0,0.3)]" : ""
          }`}
        >
          <MediaFrame item={item} sizes={sizes} />
        </div>
        <figcaption className="mt-3 text-[10px] italic">{item.caption}</figcaption>
      </figure>
    </li>
  );
}
