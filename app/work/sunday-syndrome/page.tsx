import type { Metadata } from "next";
import CaseStudy from "@/components/case/CaseStudy";
import { sunday } from "@/content/sunday";

export const metadata: Metadata = {
  title: `${sunday.name} — Caroline Vind`,
  description: sunday.intro,
};

export default function Page() {
  return <CaseStudy data={sunday} />;
}
