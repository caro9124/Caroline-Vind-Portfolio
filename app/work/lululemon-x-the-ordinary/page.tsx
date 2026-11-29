import type { Metadata } from "next";
import CaseStudy from "@/components/case/CaseStudy";
import { lululemon } from "@/content/lululemon";

export const metadata: Metadata = {
  title: `${lululemon.name} — Caroline Vind`,
  description: lululemon.intro,
};

export default function Page() {
  return <CaseStudy data={lululemon} />;
}
