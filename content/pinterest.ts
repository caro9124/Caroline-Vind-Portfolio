// Organic Pinterest Growth, shown as a case study in the same style as PIECES and VIA
// (app/work/organic-pinterest-growth).
// The breakout-pin figures are Caroline's own (from the Readymag project; that pin peaked before
// Pinterest's two-year analytics window). The account figures were read from Pinterest Analytics on
// 27 Nov 2026: pins she created, organic only, no ads.

import type { Slot } from "./pieces";

const dir = "/images/projects/organic-pinterest-growth";

export const pinterest = {
  slug: "organic-pinterest-growth",
  name: "Organic Pinterest Growth",
  focus: "10M+ impressions on one pin · 1.86M across the account",
  note: "zero ad spend",
  period: "2024 – ongoing",
  channel: "Pinterest",
  format: "My own fashion & lifestyle photos",
  distribution: "100% organic",
  intro:
    "It started with one fashion pin that organically passed 10 million impressions without paid promotion. Since then I’ve kept posting, and more and more of my pins are finding their own audience, turning a single viral moment into a steadily growing account.",

  /** The breakout pin, all time. */
  results: [
    { value: "10M+", label: "impressions", detail: "on a single pin, fully organic" },
    { value: "100K+", label: "monthly views", detail: "at the account’s peak" },
    { value: "1.18M", label: "pin clicks", detail: "people tapping through" },
    { value: "126K+", label: "engagements", detail: "including 11.68K saves" },
  ],

  /** The whole account over Pinterest's full two-year analytics window. */
  account: {
    range: "28 Nov 2024 – 27 Nov 2026",
    stats: [
      { value: "1.86M", label: "impressions", detail: "across all my pins" },
      { value: "1.22M", label: "people reached", detail: "total audience" },
      { value: "157K", label: "engagements", detail: "129K people engaging" },
      { value: "151K", label: "pin clicks", detail: "taps into a pin" },
    ],
    /** Same metrics, period by period, as Pinterest Analytics reports them. */
    periods: [
      { label: "Last 30 days", impressions: "73K", engagements: "2.9K", clicks: "2.6K", saves: "150" },
      { label: "Last 90 days", impressions: "225K", engagements: "9.4K", clicks: "8.9K", saves: "455" },
      { label: "Last 6 months", impressions: "399K", engagements: "17.3K", clicks: "16.4K", saves: "873" },
      { label: "Last 12 months", impressions: "1.04M", engagements: "82K", clicks: "80.2K", saves: "1.73K" },
      { label: "The 12 months before", impressions: "820K", engagements: "75K", clicks: "71.2K", saves: "3.51K" },
      { label: "Two years in total", impressions: "1.86M", engagements: "157K", clicks: "151K", saves: "5.24K" },
    ],
  },

  breakout: {
    title: "The breakout pin",
    text: "A slogan T-shirt styled with wide jeans: one outfit photo that hit exactly what Gen Z women were searching for on Pinterest, and kept being shown long after I posted it.",
    points: [
      "Trend alignment: built around what people were already searching for",
      "Platform-specific formatting: vertical, clean and easy to save",
      "A strong visual hook that stops the scroll",
    ],
  },

  spread: {
    title: "Beyond one pin",
    text: "The account isn’t carried by one post any more. Over the last two years my pins together reached 1.22 million people, and the last 12 months grew on the year before.",
  },

  topPins: {
    title: "Pins that took off",
    text: "In the last six months alone, several new pins found an audience of their own. Outfits, details and everyday moments, all shot by me.",
    range: "1 Jun – 27 Nov 2026",
    pins: [
      { impressions: "288,662", href: "https://www.pinterest.com/pin/748864244414042307/", image: { type: "image", src: `${dir}/pin-01.jpg`, width: 736, height: 981, alt: "Matcha, coffee and a croissant on a café table", caption: "" } as Slot },
      { impressions: "22,744", href: "https://www.pinterest.com/pin/748864244398987442/", image: { type: "image", src: `${dir}/pin-02.jpg`, width: 736, height: 981, alt: "Inside a car, legs and steering wheel from the driver’s seat", caption: "" } as Slot },
      { impressions: "17,966", href: "https://www.pinterest.com/pin/748864244414041969/", image: { type: "image", src: `${dir}/pin-03.jpg`, width: 736, height: 981, alt: "Brown heeled boots and wide jeans", caption: "" } as Slot },
      { impressions: "6,582", href: "https://www.pinterest.com/pin/748864244398987602/", image: { type: "image", src: `${dir}/pin-04.jpg`, width: 736, height: 981, alt: "Grey NY cap and a light blue top with an iced drink", caption: "" } as Slot },
      { impressions: "5,623", href: "https://www.pinterest.com/pin/748864244414042222/", image: { type: "image", src: `${dir}/pin-05.jpg`, width: 736, height: 981, alt: "Black NY cap and a leather jacket", caption: "" } as Slot },
      { impressions: "3,833", href: "https://www.pinterest.com/pin/748864244400764895/", image: { type: "image", src: `${dir}/pin-06.jpg`, width: 736, height: 981, alt: "Working on a laptop at a café", caption: "" } as Slot },
    ],
  },

  why: {
    title: "Why it works",
    text: "The content resonates with Gen Z women because it lines up with current Pinterest search trends within fashion and styling, and it’s posted where and how the platform rewards it.",
    points: [
      "Real, personal photos instead of polished campaign imagery",
      "Vertical, uncluttered frames that are easy to save",
      "Consistent posting: almost 200 pins feeding the account",
      "Fashion and lifestyle themes people are already searching for",
    ],
  },

  proof: {
    title: "Straight from analytics",
    text: "Performance over time and the pins doing the heavy lifting, as Pinterest Analytics shows them.",
    items: [
      { type: "image", src: `${dir}/02-pinterest-performance-chart.webp`, width: 1400, height: 514, alt: "Pinterest performance chart", caption: "Performance over time" },
      { type: "image", src: `${dir}/03-top-pins-overview.webp`, width: 1400, height: 471, alt: "Top pins overview", caption: "Top pins" },
    ] as Slot[],
  },

  insight:
    "Trend alignment, platform-specific formatting and strong visual hooks can generate large-scale organic reach without paid media, and consistency turns one viral pin into a growing account.",

  cover: { type: "image", src: `${dir}/cover.jpg`, width: 1252, height: 1439, alt: "The fashion pin: a slogan T-shirt styled with wide jeans", caption: "The pin that started it" } as Slot,
  link: { label: "See my Pinterest", href: "https://dk.pinterest.com/carolinevind_/" },
  pinLink: { label: "View the original pin", href: "https://dk.pinterest.com/pin/748864244398987327/" },
  tools: ["Pinterest", "Pinterest Analytics", "Pinterest Trends", "Canva"],
};
