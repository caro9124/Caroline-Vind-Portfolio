// The VIA Design & Business student job, shown as a case study in the same style as PIECES
// (app/work/via-design-and-business). Copy and figures are from the Readymag project and LinkedIn.

import type { Slot } from "./pieces";

const dir = "/images/projects/via-design-and-business";
const ev = (file: string, width: number, height: number, alt: string, caption: string) =>
  ({ type: "image", src: `${dir}/events/${file}.jpg`, width, height, alt, caption }) as Slot;

export const via = {
  slug: "via-design-and-business",
  name: "VIA Design & Business",
  focus: "Instagram Strategy",
  note: "my student job",
  role: "Social Media Student Assistant",
  company: "VIA Design & Business",
  period: "Dec 2025 – Jun 2026",
  channels: "@via_design_og_business on Instagram",
  intro:
    "In my student position, I managed the Instagram presence for VIA Design & Business, handling content strategy, production, editing, and publishing. Through strategic social media content, I aimed to enhance the program’s brand perception and contribute to student recruitment and audience engagement.",

  results: [
    { value: "+19%", label: "impressions", detail: "in my first 60 days" },
    { value: "104,241", label: "organic impressions", detail: "in 30 days" },
    { value: "25%", label: "non-follower reach", detail: "content reaching new audiences" },
    { value: "0%", label: "paid distribution", detail: "every view was organic" },
  ],

  approach: {
    title: "A platform-native voice",
    text: "I introduced a more youthful, platform-native approach to the content strategy: adjusting tone, visual aesthetics, and storytelling to better align with Gen Z.",
    points: [
      "Content strategy, production, editing and publishing, from idea to post",
      "Increased engagement on video formats",
      "Stronger non-follower reach (25%)",
      "Covered events like Open House, Company Dating, Copenhagen Fashion Week and the Graduate Show ’25",
    ],
  },

  account: {
    title: "The account",
    text: "From the profile itself to the numbers behind it: the feed, and what the first months looked like in Insights.",
    items: [
      { type: "image", src: `${dir}/01-via-design-business-instagram-profile-on.webp`, width: 1400, height: 881, alt: "VIA Design & Business Instagram profile on a phone", caption: "The profile" },
      { type: "image", src: `${dir}/02-instagram-insights-87-873-views.webp`, width: 1400, height: 1663, alt: "Instagram insights: 87,873 views", caption: "Insights · 87,873 views" },
      { type: "image", src: `${dir}/03-instagram-insights-104-241-views.webp`, width: 1400, height: 1693, alt: "Instagram insights: 104,241 views", caption: "Insights · 104,241 views" },
      { type: "image", src: `${dir}/04-instagram-audience-insights.webp`, width: 1400, height: 2136, alt: "Instagram audience insights", caption: "Audience insights" },
    ] as Slot[],
  },

  reels: {
    title: "Made for the feed",
    text: "Filmed and edited by me for VIA Design & Business’ Instagram.",
    items: [
      {
        type: "video",
        src: "/videos/via-open-house.mp4",
        poster: `${dir}/events/open-house-reel-poster.jpg`,
        width: 540,
        height: 960,
        alt: "A short film from VIA Design & Business’ Open House: visitors, student work and the campus in Herning",
        caption: "Open House",
      },
      {
        type: "video",
        src: "/videos/cphfw-reel.mp4",
        poster: "/images/practice/cphfw-reel-poster.jpg",
        width: 388,
        height: 640,
        alt: "A short film from Copenhagen Fashion Week, made for VIA Design & Business’ Instagram",
        caption: "Copenhagen Fashion Week",
      },
      {
        type: "video",
        src: "/videos/gradshow-reel.mp4",
        poster: "/images/practice/gradshow-reel-poster.jpg",
        width: 360,
        height: 640,
        alt: "A short film from VIA Herning Fashion Show ’25: backstage and the finale walk",
        caption: "Graduate Show ’25",
      },
      {
        type: "video",
        src: "/videos/via-reel-kvote2.mp4",
        poster: "/videos/via-reel-kvote2.jpg",
        width: 540,
        height: 750,
        alt: "A reel for VIA Design & Business: ‘pov: du nåede heldigvis at søge kvote 2’, with shows, parties and student life",
        caption: "pov: you made it in time",
      },
      {
        type: "video",
        src: "/videos/via-reel-bitten-by-the-bug.mp4",
        poster: "/videos/via-reel-bitten-by-the-bug.jpg",
        width: 540,
        height: 750,
        alt: "A reel for VIA Design & Business: encouraging students to apply through kvote 2, from the exhibition and the workshops",
        caption: "Apply to kvote 2",
      },
      {
        type: "video",
        src: "/videos/via-reel-models.mp4",
        poster: "/videos/via-reel-models.jpg",
        width: 540,
        height: 750,
        alt: "A reel for VIA Design & Business: students building miniature room models in the workshop",
        caption: "Model making in the workshop",
      },
    ] as Slot[],
  },

  events: {
    title: "On location",
    text: "Covering VIA’s own events on campus in Herning, two days in a row: shooting the photos and clips that became posts, stories and reels.",
    groups: [
      {
        name: "Open House",
        date: "18 Feb 2026",
        items: [
          { type: "image", src: `${dir}/events/linkedin-open-house.jpg`, width: 647, height: 1400, alt: "A VIA student counsellor sharing Caroline’s Open House reel on LinkedIn", caption: "My reel, shared on LinkedIn by a VIA student counsellor" } as Slot,
          ev("open-house-01", 900, 1200, "A ‘Velkommen til Campus Herning’ roll-up banner at the entrance", "Welcome to Campus Herning"),
          ev("open-house-07", 675, 1200, "A Fashion Design roll-up banner in the corridor", "Fashion Design"),
          ev("open-house-02", 900, 1200, "Printed textiles and a tailored jacket on display", "Textile prints"),
          ev("open-house-09", 675, 1200, "Mannequins dressed in student garments", "Student garments"),
          ev("open-house-04", 900, 1200, "Clothing rails and tables in the fashion workshop", "The workshop"),
          ev("open-house-05", 900, 1200, "A table of student branding projects and posters", "Student projects"),
          ev("open-house-03", 900, 1200, "Fabric swatches hanging on a rail", "Fabric samples"),
          ev("open-house-08", 675, 1200, "Portfolio prints laid out on a long table with tulips", "Portfolios"),
          ev("open-house-12", 675, 1200, "A Pattern Design roll-up banner beside clothing rails", "Pattern Design"),
          ev("open-house-10", 675, 1200, "Knitted and woven garments on mannequins", "Knitwear"),
          ev("open-house-06", 675, 1200, "A visual communication display with green props", "Visual communication"),
        ],
      },
      {
        name: "Company Dating",
        date: "19 Feb 2026",
        items: [
          ev("company-dating-01", 900, 1200, "A ‘Velkommen til Company Dating 2026’ sign", "Company Dating 2026"),
          ev("company-dating-03", 900, 1200, "Students and companies meeting under the Company Dating banner", "Students meet companies"),
          ev("company-dating-05", 900, 1200, "Two people at BESTSELLER’s stand", "BESTSELLER’s stand"),
          ev("company-dating-04", 900, 1200, "The busy hall seen from the balcony", "From the balcony"),
        ],
      },
    ],
  },

  link: { label: "Explore the account", href: "https://www.instagram.com/via_design_og_business/" },
  tools: ["Instagram", "CapCut", "Canva"],
};
