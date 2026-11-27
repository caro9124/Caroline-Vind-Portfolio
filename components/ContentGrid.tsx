"use client";

import Link from "next/link";
import { useState } from "react";
import { MediaFrame } from "@/components/pieces/PiecesMedia";
import { creationTags, type CreationItem, type CreationTag } from "@/content/creation";

// A little tilt per print, so the wall reads as pinned-up work rather than a rigid grid.
const tilts = [-0.8, 0.6, -0.4, 0.9, -0.6, 0.3];

/** Gallery of content with quiet filter chips by context (reel, ad, banner, newsletter, event). */
export default function ContentGrid({ items }: { items: CreationItem[] }) {
  const [filter, setFilter] = useState<CreationTag | "All">("All");
  const shown = filter === "All" ? items : items.filter((i) => i.tag === filter);
  const count = (t: CreationTag) => items.filter((i) => i.tag === t).length;

  return (
    <div>
      <ul className="flex flex-wrap gap-2" aria-label="Filter by context">
        {(["All", ...creationTags] as const).map((t) => {
          const on = filter === t;
          return (
            <li key={t}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 text-[11px] transition-colors duration-300 ${
                  on ? "bg-ink text-paper" : "border border-ink/25 hover:bg-blush"
                }`}
              >
                {t}
                <span className="ml-1.5 tabular-nums opacity-60">{t === "All" ? items.length : count(t)}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <ul className="mt-12 columns-2 gap-5 md:columns-3 md:gap-8 lg:columns-4">
        {shown.map((item, i) => (
          <li key={`${item.src}-${item.title}`} className="mb-10 break-inside-avoid">
            <figure data-caption={`${item.title} · ${item.caption}`} style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
              <MediaFrame item={item} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 50vw" />
              <figcaption className="mt-3">
                <p className="flex flex-col-reverse items-start gap-1.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
                  <span className="text-[clamp(0.95rem,1.3vw,1.15rem)] italic leading-tight tracking-[-0.01em]">{item.title}</span>
                  <span className="shrink-0 bg-blush px-1.5 py-0.5 text-[9px] uppercase tracking-[0.04em]">{item.tag}</span>
                </p>
                <p className="mt-1 text-[10px] italic text-ink/70">{item.caption}</p>
                {item.href ? (
                  <Link href={item.href} className="mt-1 inline-block text-[9px] uppercase tracking-[0.04em] underline-offset-2 hover:underline">
                    {item.brand} →
                  </Link>
                ) : (
                  <p className="mt-1 text-[9px] uppercase tracking-[0.04em]">{item.brand}</p>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
