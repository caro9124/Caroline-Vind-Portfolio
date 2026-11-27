"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import type { Slot } from "@/content/pieces";

/*
 * One frame of the PIECES case study: a photo, a silent looping film that only plays while it's on
 * screen (optionally cropped, e.g. to drop browser chrome from a screen recording), or an empty
 * placeholder frame waiting for Caroline's own file.
 */
export function MediaFrame({ item, sizes, className = "" }: { item: Slot; sizes: string; className?: string }) {
  if (item.type === "placeholder") return <Placeholder item={item} className={className} />;
  if (item.type === "image") {
    return (
      <div
        className={`print-grain relative ${className}`}
        data-zoom="image"
        data-src={item.src}
        data-alt={item.alt}
        role="button"
        tabIndex={0}
        aria-label={`${item.alt}, view larger`}
      >
        <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={sizes} className="h-auto w-full" />
      </div>
    );
  }
  return <ClipVideo item={item} className={className} />;
}

function ClipVideo({ item, className }: { item: Extract<Slot, { type: "video" }>; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    // Inside a <SyncedVideos> group, the group starts and stops every film together.
    if (video.closest("[data-synced-videos]")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const c = item.crop ?? { x: 0, y: 0, w: 1, h: 1 };
  // The frame keeps the cropped area's proportions; the film is scaled up and shifted behind it.
  const aspect = (item.width * c.w) / (item.height * c.h);

  return (
    <div
      className={`relative overflow-hidden bg-ink/5 ${className}`}
      style={{ aspectRatio: aspect }}
      data-zoom="video"
      data-src={item.src}
      data-poster={item.poster}
      data-alt={item.alt}
      data-width={item.width}
      data-height={item.height}
      data-crop={item.crop ? JSON.stringify(item.crop) : undefined}
      role="button"
      tabIndex={0}
      aria-label={`${item.alt}, view larger`}
    >
      <video
        ref={ref}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={item.alt}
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

function Placeholder({ item, className }: { item: Extract<Slot, { type: "placeholder" }>; className: string }) {
  return (
    <div
      role="img"
      aria-label={`${item.caption} (${item.hint})`}
      className={`relative flex flex-col items-center justify-center border border-dashed border-ink/30 bg-[#f3f0ea] ${className}`}
      style={{ aspectRatio: `${item.width} / ${item.height}` }}
    >
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-blush" />
      <span className="mt-3 rotate-[-3deg] font-script text-[1.35rem] leading-none text-ink/60">{item.hint}</span>
    </div>
  );
}

/**
 * Plays every film inside it in sync: when the group scrolls into view (or is hovered), all of them
 * restart from the first frame together, so a row of newsletters scrolls side by side.
 */
export function SyncedVideos({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const videos = () => [...root.querySelectorAll("video")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos().forEach((v) => (v.controls = true));
      return;
    }
    const restart = () => {
      const all = videos();
      all.forEach((v) => {
        v.preload = "auto";
        v.currentTime = 0;
      });
      all.forEach((v) => v.play().catch(() => {}));
    };
    // Start loading a little before the group arrives, so the films begin in step.
    const warm = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videos().forEach((v) => (v.preload = "auto"));
          warm.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    warm.observe(root);
    // Any part of the group well inside the screen counts, so tall stacks on phones still start.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) restart();
        else videos().forEach((v) => v.pause());
      },
      { rootMargin: "-25% 0px" },
    );
    observer.observe(root);
    root.addEventListener("mouseenter", restart);
    return () => {
      warm.disconnect();
      observer.disconnect();
      root.removeEventListener("mouseenter", restart);
    };
  }, []);

  return (
    <div ref={ref} data-synced-videos className={className}>
      {children}
    </div>
  );
}
