// The Studio page: content Caroline has planned, styled, shot and edited, across brands.
// It's the gallery view of everything in the case studies, interleaved so the wall mixes formats.

import { pieces, type Piece, type Slot } from "./pieces";

export const creationIntro =
  "I plan, style and shoot content and edit it into posts, reels, paid social ads and campaign visuals – authentic, product-focused content that works across Instagram, Meta ads, newsletters and the webshop.";

export const creationTags = [
  "Instagram reel",
  "Paid social ad",
  "Instagram story",
  "TikTok",
  "AI creative",
  "Fashion show",
  "Shoot photo",
  "Newsletter",
  "Webshop & Shopify",
  "Digicam",
  "Event coverage",
] as const;
export type CreationTag = (typeof creationTags)[number];

export type CreationItem = Piece & { title: string; tag: CreationTag; brand: string; href?: string };

const piecesHref = `/work/${pieces.slug}`;
const real = (items: Slot[]) => items.filter((i): i is Piece => i.type !== "placeholder");
const tag = (items: Slot[], t: CreationTag, title?: (p: Piece) => string): CreationItem[] =>
  real(items).map((p) => ({
    ...p,
    title: title ? title(p) : p.caption.replace(/^(Ad|Stories|Raw footage|Everyday|Carousel) · /, ""),
    tag: t,
    brand: "PIECES",
    href: piecesHref,
  }));

// Each stream, in its own order.
const streams: CreationItem[][] = [
  tag(pieces.reels.organic, "Instagram reel"),
  tag(pieces.reels.paid, "Paid social ad"),
  // Every PIECES shoot, including the ones where Caroline is the model (and the candle clip).
  tag(pieces.styled.groups.flatMap((g) => g.photos), "Shoot photo"),
  tag(pieces.newsletters.items, "Newsletter", (p) => p.caption),
  tag(pieces.instagram.stories, "Instagram story"),
  tag([pieces.hero, ...pieces.webshop.themes, pieces.webshop.desktop, ...pieces.webshop.mobile], "Webshop & Shopify"),
  tag(pieces.digicam.items, "Digicam"),
  tag(pieces.reopening.items, "Event coverage"),
];

// Round-robin through the streams so neighbouring tiles differ.
const interleaved: CreationItem[] = [];
const seen = new Set<string>();
for (let i = 0; streams.some((s) => i < s.length); i++) {
  for (const s of streams) {
    const item = s[i];
    if (item && !seen.has(item.src)) {
      seen.add(item.src);
      interleaved.push(item);
    }
  }
}

const via: CreationItem[] = [
  {
    type: "video",
    src: "/videos/cphfw-reel.mp4",
    poster: "/images/practice/cphfw-reel-poster.jpg",
    width: 388,
    height: 640,
    alt: "A short film from Copenhagen Fashion Week, made for VIA Design & Business’ Instagram",
    caption: "Filmed & edited for VIA Design & Business’ Instagram",
    title: "Copenhagen Fashion Week",
    tag: "Event coverage",
    brand: "VIA Design & Business",
    href: "/work/via-design-and-business",
  },
  {
    type: "video",
    src: "/videos/gradshow-reel.mp4",
    poster: "/images/practice/gradshow-reel-poster.jpg",
    width: 360,
    height: 640,
    alt: "A short film from VIA Herning Fashion Show ’25: backstage and the finale walk",
    caption: "Backstage and the finale walk, filmed for VIA Design & Business",
    title: "Graduate Fashion Show ’25",
    tag: "Fashion show",
    brand: "VIA Design & Business",
    href: "/work/via-design-and-business",
  },
];

// Copenhagen Fashion Week, behind the scenes with Baum und Pferdgarten (also on the About/practice page).
const cphfw = (file: string, width: number, height: number, alt: string, caption: string): CreationItem => ({
  type: "image",
  src: `/images/practice/${file}.jpg`,
  width,
  height,
  alt,
  caption,
  title: "Copenhagen Fashion Week",
  tag: "Event coverage",
  brand: "Baum und Pferdgarten",
});
const fashionWeek: CreationItem[] = [
  cphfw("cphfw-runway-group", 1200, 1600, "The team on the runway under the lighting rig before the show", "Pre-show setup on the runway"),
  cphfw("cphfw-runway-carpet", 1200, 1600, "The runway carpet with Baum und Pferdgarten printed along its edge", "The runway, before the doors open"),
  cphfw("cphfw-boxes-colour", 1200, 1600, "Baum und Pferdgarten boxes and bags waiting backstage", "Backstage"),
  cphfw("cphfw-empty-venue", 1200, 1600, "The empty venue, set and ready for guests", "Set and ready"),
];

// Walking for a graduating designer at the VIA Graduate Fashion Show ’25 (also under In practice).
const gfs = (n: string, width: number, height: number, alt: string, caption: string): CreationItem => ({
  type: "image",
  src: `/images/practice/gradshow-${n}.jpg`,
  width,
  height,
  alt,
  caption,
  title: "Graduate Fashion Show ’25",
  tag: "Fashion show",
  brand: "VIA Design & Business",
});
const gradShow: CreationItem[] = [
  gfs("01", 800, 1066, "Caroline seated in a sheer tulle gown from the graduate collection", "Shot by Alissa Leonie Lang"),
  gfs("07", 902, 1200, "The finale walk, all the looks on the runway together", "The finale walk"),
  gfs("11", 1088, 1200, "Backstage with the other models after the show", "Backstage after the show"),
  gfs("02", 800, 1073, "Caroline walking the runway in the tulle gown", "On the runway"),
  gfs("10", 900, 1200, "Three of the looks, in black and white", "Three looks"),
  gfs("08", 901, 1200, "Backstage, lacing up a corset before the show", "Backstage"),
  gfs("03", 800, 1066, "Backstage styling before the show", "Final fitting"),
  gfs("05", 800, 1074, "Three models in looks from the collection", "The collection"),
  gfs("09", 903, 1200, "Detail of the tulle and satin gown Caroline wore", "Gown detail"),
  gfs("04", 800, 600, "The models together in looks from the graduate collection", "The models"),
];

// VIA's own events on campus in Herning, and more from Copenhagen Fashion Week (Jan–Feb 2026).
const viaHref = "/work/via-design-and-business";
const viaEvent = (file: string, width: number, height: number, alt: string, caption: string, title: string): CreationItem => ({
  type: "image",
  src: `/images/projects/via-design-and-business/events/${file}.jpg`,
  width,
  height,
  alt,
  caption,
  title,
  tag: "Event coverage",
  brand: "VIA Design & Business",
  href: viaHref,
});
const events: CreationItem[] = [
  {
    type: "video",
    src: "/videos/via-open-house.mp4",
    poster: "/images/projects/via-design-and-business/events/open-house-reel-poster.jpg",
    width: 540,
    height: 960,
    alt: "A short film from VIA Design & Business’ Open House: visitors, student work and the campus in Herning",
    caption: "Filmed & edited for VIA Design & Business’ Instagram",
    title: "Open House",
    tag: "Event coverage",
    brand: "VIA Design & Business",
    href: viaHref,
  },
  {
    type: "video",
    src: "/videos/cphfw-day-in-the-life.mp4",
    poster: "/images/practice/cphfw-day-in-the-life-poster.jpg",
    width: 540,
    height: 960,
    alt: "A day-in-the-life film from Copenhagen Fashion Week: talks, a happy hour, an afterparty, volunteering and the Baum und Pferdgarten show",
    caption: "Filmed & edited for my own TikTok",
    title: "Day in the life at CPHFW",
    tag: "TikTok",
    brand: "My TikTok",
  },  cphfw("cphfw-backstage-team", 900, 1200, "The crew with the models backstage after the show", "Backstage after the show"),
  viaEvent("company-dating-01", 900, 1200, "A ‘Velkommen til Company Dating 2026’ sign", "Welcome sign", "Company Dating"),
  viaEvent("open-house-07", 675, 1200, "A Fashion Design roll-up banner in the corridor", "Fashion Design", "Open House"),

  viaEvent("open-house-09", 675, 1200, "Mannequins dressed in student garments", "Student garments", "Open House"),
  cphfw("cphfw-runway-walk", 675, 1200, "A model walking the Baum und Pferdgarten runway", "On the runway"),
  viaEvent("company-dating-04", 900, 1200, "The busy hall seen from the balcony", "From the balcony", "Company Dating"),
  viaEvent("open-house-02", 900, 1200, "Printed textiles and a tailored jacket on display", "Textile prints", "Open House"),
  cphfw("cphfw-front-row", 1200, 675, "The front row along the runway during the show", "The front row"),
  viaEvent("company-dating-05", 900, 1200, "Two people at BESTSELLER’s stand", "BESTSELLER’s stand", "Company Dating"),
  viaEvent("open-house-08", 675, 1200, "Portfolio prints laid out on a long table with tulips", "Portfolios", "Open House"),
  cphfw("cphfw-runway-look", 900, 1200, "A look on the runway under the lighting rig", "A look from the show"),
  viaEvent("open-house-04", 900, 1200, "Clothing rails and tables in the fashion workshop", "The workshop", "Open House"),
  viaEvent("company-dating-03", 900, 1200, "Students and companies meeting under the Company Dating banner", "Students meet companies", "Company Dating"),
  cphfw("cphfw-backstage-bags", 1200, 900, "Backstage bags printed with the show’s name", "Backstage bags"),
  viaEvent("open-house-10", 675, 1200, "Knitted and woven garments on mannequins", "Knitwear", "Open House"),
  cphfw("cphfw-carry", 900, 1200, "Carrying rolls of runway material up the stairs", "Setting up"),
];


// Reels for VIA's Instagram, and TikTok-style edits (Nov 2026 upload).
const vid = (src: string, w: number, h: number, alt: string, caption: string, title: string, tag: CreationTag, brand: string, href?: string): CreationItem => ({
  type: "video",
  src: `/videos/${src}.mp4`,
  poster: `/videos/${src}.jpg`,
  width: w,
  height: h,
  alt,
  caption,
  title,
  tag,
  brand,
  ...(href ? { href } : {}),
});
const tiktoks: CreationItem[] = [
  vid("tiktok-runway-01", 540, 960, "A split-screen runway edit: three views of the same show, stacked", "Filmed & edited for my own TikTok", "Runway, split three ways", "TikTok", "My TikTok"),
  vid("pieces-summer-school", 540, 960, "A summer film in a meadow, ending on ‘build your summer piece by piece’ and the PIECES logo", "A PIECES concept, made for a school project", "Build your summer piece by piece", "TikTok", "School project · PIECES"),
  vid("tiktok-runway-02", 540, 960, "A split-screen runway edit: the runway from above and the show’s name on screen", "Filmed & edited for my own TikTok", "Runway, from above", "TikTok", "My TikTok"),
];
const viaReels: CreationItem[] = [
  vid("via-reel-kvote2", 540, 750, "A reel for VIA Design & Business: ‘pov: du nåede heldigvis at søge kvote 2’", "Filmed & edited for VIA Design & Business’ Instagram", "pov: you made it in time", "Instagram reel", "VIA Design & Business", viaHref),
  vid("via-reel-bitten-by-the-bug", 540, 750, "A reel for VIA Design & Business encouraging students to apply through kvote 2", "Filmed & edited for VIA Design & Business’ Instagram", "Apply to kvote 2", "Instagram reel", "VIA Design & Business", viaHref),
  vid("via-reel-models", 540, 750, "A reel for VIA Design & Business: students building miniature room models", "Filmed & edited for VIA Design & Business’ Instagram", "Model making in the workshop", "Instagram reel", "VIA Design & Business", viaHref),
];

const aiCreative: CreationItem[] = [
  vid("ai-runway", 960, 540, "An AI-generated runway film for a Balenciaga x Onitsuka Tiger collaboration concept: futuristic looks in silver, black and yellow, and neon green", "An AI runway film for a collab concept, made for a school project", "Balenciaga x Onitsuka Tiger", "AI creative", "School project"),
  vid("ai-mayas-room", 640, 778, "An AI-generated clip of a model in a black bodysuit and jeans, sitting in a sunlit room", "AI example shot, brought to life · made with Savanah", "MAYAS Bodysuit: in the room", "AI creative", "School project"),
  vid("ai-mayas-field", 540, 898, "An AI-generated clip of a model in a black bodysuit and jeans, leaning on a truck by hay bales", "AI example shot, brought to life · made with Savanah", "MAYAS Bodysuit: on the farm", "AI creative", "School project"),

  {
    type: "image",
    src: "/images/ai/mayas-sporty-basic.jpg",
    width: 1600,
    height: 900,
    alt: "‘Sporty Basic’ moodboard of bodysuit looks, a camcorder and film-strip photos",
    caption: "The ‘Sporty Basic’ moodboard behind it",
    title: "MAYAS Bodysuit: moodboard",
    tag: "AI creative",
    brand: "School project",
  },
  {
    type: "image",
    src: "/images/ai/mayas-field-still.jpg",
    width: 855,
    height: 1500,
    alt: "An AI-generated photo of a model in a black bodysuit and jeans, leaning on a truck by hay bales, with a 1994 camcorder date stamp",
    caption: "The AI still it started from · made with Savanah",
    title: "MAYAS Bodysuit: the farm still",
    tag: "AI creative",
    brand: "School project",
  },
  {
    type: "image",
    src: "/images/ai/mayas-room-still.jpg",
    width: 1044,
    height: 1334,
    alt: "An AI-generated photo of a model in a black bodysuit and jeans, sitting in a sunlit room",
    caption: "The AI still it started from · made with Savanah",
    title: "MAYAS Bodysuit: the room still",
    tag: "AI creative",
    brand: "School project",
  },
];

/** Spreads `extra` evenly through `base`, starting a few tiles in. */
const sprinkle = (base: CreationItem[], extra: CreationItem[], start = 5): CreationItem[] => {
  const out = [...base];
  const step = Math.max(2, Math.floor((out.length - start) / extra.length));
  extra.forEach((item, i) => out.splice(start + i * (step + 1), 0, item));
  return out;
};

const wall: CreationItem[] = [
  ...interleaved.slice(0, 3),
  gradShow[0],
  ...interleaved.slice(3, 6),
  via[0],
  ...interleaved.slice(6, 10),
  gradShow[1],
  ...interleaved.slice(10, 14),
  fashionWeek[0],
  ...interleaved.slice(14, 17),
  gradShow[2],
  ...interleaved.slice(17, 20),
  via[1],
  ...interleaved.slice(20, 25),
  gradShow[3],
  ...interleaved.slice(25, 30),
  fashionWeek[1],
  ...interleaved.slice(30, 36),
  gradShow[4],
  ...interleaved.slice(36, 44),
  fashionWeek[2],
  ...interleaved.slice(44, 50),
  gradShow[5],
  ...interleaved.slice(50, 56),
  gradShow[6],
  ...interleaved.slice(56, 60),
  fashionWeek[3],
  ...interleaved.slice(60, 68),
  gradShow[7],
  ...interleaved.slice(68, 76),
  gradShow[8],
  ...interleaved.slice(76, 84),
  gradShow[9],
  ...interleaved.slice(84),
];

// The two newest films go near the top; the rest of the event photos spread through the wall.
export const creation: CreationItem[] = [
  ...wall.slice(0, 2),
  events[1],
  ...wall.slice(2, 4),
  events[0],
  ...wall.slice(4, 6),
  tiktoks[0],
  viaReels[0],
  ...wall.slice(6, 9),
  tiktoks[1],
  ...wall.slice(9, 11),
  viaReels[1],
  aiCreative[0],
  ...wall.slice(11, 14),
  tiktoks[2],
  aiCreative[1],
  ...wall.slice(14, 16),
  viaReels[2],
  aiCreative[2],
  ...sprinkle(wall.slice(16), [...events.slice(2), ...aiCreative.slice(3)], 3),
];
