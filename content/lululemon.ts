// Lululemon x The Ordinary: a product extension concept, as a chaptered case study
// (app/work/lululemon-x-the-ordinary). Copy follows the project description; images are the concept shots.

import type { CaseData } from "@/components/case/CaseStudy";
import type { Slot } from "./pieces";

const dir = "/images/projects/lululemon-x-the-ordinary";
const img = (file: string, width: number, height: number, alt: string, caption: string): Slot => ({
  type: "image",
  src: `${dir}/${file}.webp`,
  width,
  height,
  alt,
  caption,
});

export const lululemon: CaseData = {
  slug: "lululemon-x-the-ordinary",
  name: "Lululemon x The Ordinary",
  focus: "Product Extension Concept",
  note: "beauty, clipped on",
  facts: [
    { label: "Year", value: "2025" },
    { label: "Context", value: "Product extension concept" },
    { label: "Idea", value: "A lip balm charm for the water bottle" },
    { label: "Partners", value: "Lululemon × The Ordinary" },
  ],
  intro:
    "A rethink of the Lululemon water bottle as both a functional object and a branding opportunity, with a conceptual collaboration with The Ordinary: a clip-on lip balm charm that embeds beauty into daily wellness routines.",
  poster: {
    label: "The extension",
    value: "Bottle + charm",
    caption: "utility, personalization, cultural visibility",
    stamp: "clip it on",
  },
  chapters: [
    {
      id: "idea",
      label: "The idea",
      platform: "Strategy",
      title: "A bottle people carry everywhere",
      text: "The water bottle is already part of daily routines. The project refines it physically and then asks what else could live on it, connecting two brands whose customers already care about looking after themselves.",
      points: [
        "Physical refinements to the bottle itself",
        "A conceptual collaboration with The Ordinary",
        "A strategic extension: utility, personalization and cultural visibility",
      ],
      media: [
        { type: "video", src: "/videos/lululemon-bottle.mp4", poster: "/videos/lululemon-bottle.jpg", width: 480, height: 720, alt: "Short film of the bottle with its lip balm charm", caption: "The bottle, with its charm" },
        img("02-bottle-with-charms-in-a-bathroom", 1400, 2076, "Bottle with charms in a bathroom setting", "In the daily routine"),
        img("09-context-slide", 1400, 817, "Context slide for the project", "The context"),
      ],
    },
    {
      id: "charm",
      label: "The charm",
      platform: "Product",
      title: "A lip balm you clip on",
      text: "The charm turns lip balm into an accessory: it clips onto the bottle, comes in different flavours and colours, and lets people personalise their bottle the way they would a bag.",
      media: [
        img("03-three-lip-balm-charms", 1400, 2100, "Three lip balm charms in green, pink and red", "Three charms"),
        img("04-strawberry-lip-balm-charm", 1400, 2100, "Strawberry lip balm charm on a pink swirl", "Strawberry"),
        img("05-pink-lip-balm-charm", 1400, 2100, "Pink lip balm charm with white chocolate", "Pink"),
        { type: "video", src: "/videos/lululemon-charm.mp4", poster: "/videos/lululemon-charm.jpg", width: 480, height: 720, alt: "360° view of the lip balm charm", caption: "A 360° look" },
      ],
      columns: 4,
    },
    {
      id: "space",
      label: "In the world",
      platform: "Pop-up & gifting",
      title: "From pop-up to gift box",
      text: "The concept is shown in the places it would live: a shared pop-up space, charms displayed on plinths, and a gift box that pairs the bottle with a set of charms.",
      media: [
        img("01-lululemon-x-the-ordinary-pop-up", 1400, 2123, "Lululemon x The Ordinary pop-up space", "The pop-up"),
        img("06-charms-displayed-on-plinths", 1400, 863, "Charms displayed on plinths", "Charms on plinths"),
        img("07-gift-box-with-bottle-and-charms", 1400, 1969, "Gift box with bottle and charms", "The gift box"),
      ],
    },
    {
      id: "collab",
      label: "The collab",
      platform: "Moodboard",
      title: "Two brands, one routine",
      text: "A collage pulls the collaboration together: wellness and beauty in the same everyday object.",
      media: [img("08-lululemon-x-the-ordinary-collage", 1400, 790, "Lululemon x The Ordinary collage", "The collage")],
      columns: 2,
    },
  ],
  insight: "A small, personal object can turn a functional product into a cultural one.",
  tools: ["Canva", "AI tools"],
};
