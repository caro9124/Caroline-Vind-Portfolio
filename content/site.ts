// All editable copy and imagery for the site lives here.

export const person = {
  firstName: "Caroline",
  lastName: "Vind",
  year: "2026",
  intro:
    "studies Branding & Marketing Management at VIA and was most recently Digital Marketing & E-commerce Intern at PIECES (BESTSELLER), running the webshop, newsletters and Instagram. Drawn to beauty, fashion and lifestyle brands, where strategy, creativity and culture all meet.",
};

/** The live address, used for link previews, the sitemap and search engines. */
export const site = { url: "https://caroline-vind-portfolio.vercel.app" };

// Words that get a pink highlight when the mouse passes over them (matched case-insensitively).
export const keywords = [
  "creative strategist",
  "designer",
  "branding",
  "campaigns",
  "content",
  "digital experiences",
  "strategy",
  "design",
  "sketching",
  "brands",
  "campaign",
  "marketing",
  "storytelling",
  "visual identity",
  "art direction",
  "visual intuition",
];

// Copy beside the stippled portrait below the hero. Placeholder text: rewrite in your own words.
export const aboutTeaser = {
  label: "About",
  heading: "Hello, I'm Caroline.",
  body: "Strategy, storytelling and a lot of figuring things out in between. I like finding unexpected ways to make an idea work, from shaping a brand to building campaigns, content and digital experiences around it. And I have a strong visual intuition: I can usually tell what looks right, on a feed, a shoot or a page, before I can explain why.",
  linkLabel: "More about me",
  href: "/about",
};

// The creative process, told as a hand-drawn journey on the homepage (one entry per drawn stage,
// the last one sits by the arrow into the closing note). Each stage links to where it really happened.
export const processStages = [
  {
    title: "research",
    line: "Understand the brand, audience & world around it.",
    proof: { label: "The Improved Bag: user interviews & market analysis", href: "/work/the-improved-bag" },
  },
  {
    title: "define",
    line: "Find the problem, opportunity & objective.",
    proof: { label: "PIECES: one red thread from webshop to Instagram", href: "/work/pieces-stores-denmark" },
  },
  {
    title: "strategize",
    line: "Decide what the brand should say, do & stand for.",
    proof: { label: "Every PIECES channel planned on one calendar", href: "/work/pieces-stores-denmark#calendar" },
  },
  {
    title: "concept",
    line: "Find the idea that brings it all together.",
    proof: { label: "Sunday Syndrome: a streetwear brand from scratch", href: "/work/sunday-syndrome" },
  },
  {
    title: "create",
    line: "Turn the idea into something people can experience.",
    proof: { label: "Styling, shooting & editing PIECES’ reels and ads", href: "/work/pieces-stores-denmark#reels" },
  },
  {
    title: "activate",
    line: "Put it into the world. Learn. Refine.",
    proof: { label: "Newsletters opened by 40–42%, three times a week", href: "/work/pieces-stores-denmark#newsletters" },
  },
];

// The closing note at the bottom of the home page.
export const closing = {
  label: "Your brand, next",
  heading: "Have a brand that needs a story?",
  note: "the arrow was pointing here all along",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/content" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// Proof up front: the strongest result from each piece of work, linking to where it's shown.
export const highlights = [
  { value: "1.09M", label: "organic Pinterest impressions", detail: "on one pin, zero ad spend", href: "/work/organic-pinterest-growth" },
  { value: "140K+", label: "organic views for VIA", detail: "in 60 days on Instagram", href: "/work/via-design-and-business" },
  { value: "40–42%", label: "newsletter open rates", detail: "3 a week at PIECES", href: "/work/pieces-stores-denmark#newsletters" },
  { value: "+186", label: "Instagram followers", detail: "@piecesstoresdk, past 3,000", href: "/work/pieces-stores-denmark#instagram" },
];

export type CollageItem = {
  src: string;
  alt: string;
  /** Position and size as percentages of the collage box. */
  top: number;
  left: number;
  width: number;
  /** width / height */
  aspect: number;
  rotate?: number;
  z?: number;
  /** Optional irregular "cut-out" edge (not needed for PNGs that are already cut out). */
  clipPath?: string;
  /** Show a colour photo in black and white to match the collage. */
  grayscale?: boolean;
};

export const collage: CollageItem[] = [
  {
    src: "/images/pattern-pink.svg",
    alt: "Pale pink ornamental pattern",
    top: 53,
    left: 21,
    width: 43,
    aspect: 1,
    rotate: -1.5,
    z: 1,
  },
  {
    src: "/images/caroline-child.png",
    alt: "Caroline as a child",
    top: 24,
    left: 0,
    width: 37,
    aspect: 262 / 279,
    rotate: 0.5,
    z: 2,
    grayscale: true,
  },
  {
    src: "/images/caroline-full-body.jpg",
    alt: "Full-length black and white portrait of Caroline",
    top: 0,
    left: 54,
    width: 46,
    aspect: 786 / 1181,
    rotate: 0,
    z: 3,
  },
];
