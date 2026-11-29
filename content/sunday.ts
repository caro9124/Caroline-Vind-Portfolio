// Sunday Syndrome: a conceptual streetwear brand (passion project), as a chaptered case study
// (app/work/sunday-syndrome). Copy follows Caroline's Canva deck; images are slides and mock-ups from it.

import type { CaseData } from "@/components/case/CaseStudy";
import type { Slot } from "./pieces";

const dir = "/images/projects/sunday-syndrome";
const img = (file: string, width: number, height: number, alt: string, caption: string): Slot => ({
  type: "image",
  src: `${dir}/${file}.webp`,
  width,
  height,
  alt,
  caption,
});

export const sunday: CaseData = {
  slug: "sunday-syndrome",
  name: "Sunday Syndrome",
  focus: "Brand Identity & Campaign Strategy",
  note: "symptoms may occur™",
  facts: [
    { label: "Year", value: "2026" },
    { label: "Context", value: "Conceptual streetwear brand" },
    { label: "Audience", value: "Ages 18–26, urban, comfort-loving" },
    { label: "Scope", value: "Identity, campaign, PR, activation, email, SEO" },
  ],
  intro:
    "A fictional streetwear brand built to explore branding, campaign creation and marketing strategy: a soft-structured uniform for urban individuals resisting urgency culture. Not trend-driven, but unapologetically comfortable.",
  link: { label: "See the full Canva deck", href: "https://canva.link/3mixl4d4gv52ym8" },
  poster: {
    label: "The big idea",
    value: "No cure.",
    caption: "Only comfort.",
    stamp: "wear it",
  },
  chapters: [
    {
      id: "brand",
      label: "Brand identity",
      platform: "Logo & palette",
      title: "A royal-blue uniform",
      text: "Sunday Syndrome™ is a soft-structured uniform for urban individuals resisting urgency culture. The identity is built around one saturated royal blue, a soft off-white, and a star brandmark that can sit anywhere: on a hoodie, a sticker or a poster.",
      points: [
        "unapologetically comfortable",
        "the feeling of giving into comfort",
        "crafted for your off-days",
        "chase the sunday scaries away",
      ],
      palette: [
        { hex: "#0d0ed6", name: "Royal blue" },
        { hex: "#f8f8f8", name: "Off-white" },
        { hex: "#DADCE0", name: "Fog" },
        { hex: "#2E2F33", name: "Ink" },
        { hex: "#F4F3EF", name: "Paper" },
      ],
      media: [
        img("06-logo-marks-on-blue", 1400, 788, "Sunday Syndrome logo marks on royal blue", "Primary logo, secondary logo and brandmark"),
        img("07-star-logo-marks", 1400, 788, "The star brandmark and round logo", "The star brandmark"),
        img("08-secondary-colour-palette-graphic", 1400, 788, "Secondary colour palette graphic in orange and yellow", "Secondary palette"),
      ],
    },
    {
      id: "campaign",
      label: "Campaign",
      platform: "Strategy",
      title: "Sunday Syndrome as a contagious state",
      text: "The campaign presents Sunday Syndrome as a cultural state observed in high-density urban environments, with the creatives generated in Higgsfield. Individuals begin to resist urgency by physically detaching from movement. Stillness spreads. The uniform: soft, oversized, royal blue.",
      points: [
        "The world moves fast. We observe resistance.",
        "Symptoms include stillness and oversized silhouettes.",
        "There is no cure.",
      ],
      stats: [
        { value: "2–3M", label: "organic impressions", detail: "goal for the first 4 weeks" },
        { value: "500K+", label: "video views", detail: "campaign goal" },
        { value: "35%+", label: "engagement", detail: "on carousel posts" },
        { value: "1,000+", label: "UGC posts", detail: "with the campaign hashtag" },
      ],
      media: [
        img("01-hero-campaign-visual-there-is-no", 1400, 933, "Hero campaign visual: “There is no cure. Only comfort.”", "Hero visual"),
        img("09-moodboard", 1400, 788, "Moodboard of oversized silhouettes and city scenes", "Moodboard"),
      ],
      columns: 2,
    },
    {
      id: "out-of-home",
      label: "Out of home",
      platform: "Paid ads",
      title: "Placed in urban areas",
      text: "Billboards, subway cars and street posters put the campaign where the target audience is already rushing past it, each variation carrying a different symptom.",
      media: [
        img("02-billboard-mock-up", 1400, 1070, "Billboard mock-up", "Billboard"),
        img("03-campaign-poster-in-a-subway-car", 1400, 1050, "Campaign poster in a subway car", "In the subway"),
        img("04-campaign-posters-in-situ", 1400, 937, "Campaign posters in situ", "Posters in situ"),
        img("05-poster-variations", 1400, 788, "Poster variations: ‘There is no cure’ and ‘Symptom alert’", "Poster variations"),
      ],
      columns: 2,
    },
    {
      id: "detection-app",
      label: "Activation",
      platform: "QR & web app",
      title: "The Sunday Syndrome™ Detection App",
      text: "When people scan a QR code on a poster, billboard or subway ad, a mobile web app “diagnoses” them with Sunday Syndrome and unlocks a discount on the drop.",
      stepsTitle: "user flow",
      steps: [
        { title: "Sees a poster or billboard" },
        { title: "QR code says: “Test if you have it.”" },
        { title: "Takes the symptom test" },
        { title: "Diagnosis + discount code" },
      ],
      media: [
        img("10-app-screens-on-phones", 1400, 1051, "App screens on phones: diagnosis and symptom alert", "The app"),
        img("11-digital-screen-activation", 1400, 788, "A digital street screen with the QR code", "A street screen with the QR code"),
      ],
      columns: 2,
    },
    {
      id: "pr-email",
      label: "PR & email",
      platform: "Influencers, newsletter",
      title: "The Diagnosis Kit",
      text: "Influencers receive a “diagnosis kit” confirming they have caught Sunday Syndrome: the royal blue hoodie, a diagnosis card, a QR code card, stickers and a symptom guide. Email then carries the story on, drives traffic to the product launch page and reinforces the tone and visual identity.",
      points: [
        "PR package: hoodie, diagnosis card, QR card, stickers, symptom guide",
        "Instagram feed and email campaign tell one story",
        "Goal: 3,000 new email subscribers and a 25% returning customer rate",
      ],
      media: [img("12-pr-package-sunday-syndrome-diagnosis-kit", 1400, 788, "PR package: the Sunday Syndrome diagnosis kit", "The diagnosis kit")],
      columns: 2,
    },
    {
      id: "voice",
      label: "SEO & voice",
      platform: "Copywriting",
      title: "Dry humour, slightly clinical",
      text: "Search and copy work together: a landing page and product pages optimised for the anti-hustle streetwear space, and a tone of voice that is minimal, fashion-editorial and memorable enough to share.",
      points: [
        "Keywords: anti-hustle streetwear, oversized royal blue hoodie, sunday aesthetic clothing",
        "Alt text and metadata added to every campaign visual",
        "Tone: dry humour, minimal, slightly clinical, fashion-editorial",
      ],
      quotes: ["You may be experiencing symptoms.", "There is no cure. Only comfort.", "Observed in high-density environments."],
      stepsTitle: "five-month rollout",
      steps: [
        { title: "Month 1", text: "Tease launch" },
        { title: "Month 2", text: "Launch" },
        { title: "Month 3", text: "Scale" },
        { title: "Month 4", text: "PR and community events" },
        { title: "Month 5", text: "Expand" },
      ],
    },
  ],
  insight: "It spreads quietly. You don’t fight it. You wear it.",
  tools: ["Canva", "Higgsfield", "Google Gemini", "Midjourney", "Adobe Photoshop"],
};
