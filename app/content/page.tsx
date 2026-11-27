import type { Metadata } from "next";
import ContentGrid from "@/components/ContentGrid";
import SiteNav from "@/components/SiteNav";
import { creation, creationIntro } from "@/content/creation";

export const metadata: Metadata = { title: "Studio — Caroline Vind", description: creationIntro };

export default function ContentPage() {
  return (
    <>
      <SiteNav />
      <main className="px-6 pb-32 pt-[28vh] md:px-10 lg:px-[4.5vw]">
        <p className="text-[10px] italic">(Content creation)</p>
        <h1 className="animate-rise mt-4 text-[clamp(3rem,8vw,6rem)] italic leading-[0.9] tracking-[-0.035em]">
          Studio{" "}
          <span className="align-top text-[11px] not-italic tracking-normal">({creation.length})</span>
        </h1>
        <p className="mt-6 max-w-[360px] text-[12px] leading-[1.45]">{creationIntro}</p>
        <p className="mt-4 rotate-[-2deg] font-script text-[1.35rem] leading-none">planned, styled, shot & edited by me</p>
        <div className="mt-14">
          <ContentGrid items={creation} />
        </div>
      </main>
    </>
  );
}
