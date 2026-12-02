// The PIECES internship, shown as its own large case study (app/work/pieces-stores-denmark).
// Copy follows Caroline's brief. Figures are read from her Klaviyo and Instagram screenshots
// (Instagram's own 30-day comparisons). No revenue figures, on purpose: she'll add them only
// with approval from PIECES.

export type Media =
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | {
      type: "video";
      src: string;
      poster: string;
      width: number;
      height: number;
      alt: string;
      /** Show only part of the frame (fractions of width/height), e.g. to drop browser chrome. */
      crop?: { x: number; y: number; w: number; h: number };
    };


/** A captioned piece of media; used in the reel walls and webshop/newsletter rows. */
export type Piece = Media & { caption: string };

/** An empty frame shown until Caroline adds the file (set `type`, `src` etc. to replace it). */
export type Slot = Piece | { type: "placeholder"; width: number; height: number; caption: string; hint: string };

const slot = (caption: string, hint: string, width = 4, height = 5): Slot => ({ type: "placeholder", width, height, caption, hint });

const v = "/videos/pieces";
const img = "/images/pieces";

// Desktop screen recordings: the top ~9.5% is browser tabs and the address bar.
const browser = { x: 0, y: 0.095, w: 1, h: 0.905 };
// Newsletters sit in a centred column of the Klaviyo web view.
const newsletterColumn = { x: 0.295, y: 0.095, w: 0.41, h: 0.905 };

type Crop = { x: number; y: number; w: number; h: number };

const video = (file: string, width: number, height: number, alt: string, caption: string, crop?: Crop): Piece => ({
  type: "video",
  src: `${v}/${file}.mp4`,
  poster: `${v}/${file}.jpg`,
  width,
  height,
  alt,
  caption,
  ...(crop ? { crop } : {}),
});
const reel = (file: string, alt: string, caption: string) => video(file, 360, 640, alt, caption);
const shot = (file: string, alt: string): Piece => ({
  type: "image",
  src: `${img}/shoot/${file}.jpg`,
  width: 1050,
  height: 1400,
  alt,
  caption: alt,
});

export const pieces = {
  slug: "pieces-stores-denmark",
  name: "PIECES Internship",
  focus: "Digital Marketing & E-commerce Internship",
  role: "Digital Marketing & E-commerce Intern",
  company: "PIECES (BESTSELLER)",
  period: "Oct 2026 – Dec 2026",
  channels: "piecesstores.dk (Shopify), @piecesstoresdk, Klaviyo newsletters, Meta ads",
  note: "strategy meets styling",
  intro:
    "Responsible for the webshop piecesstores.dk (Shopify), the @piecesstoresdk Instagram, newsletters (Klaviyo) and campaigns – with a focus on creating a clear red thread across all channels.",
  idea: "My objective was to grow every channel by building one clear red thread across them: a consistent visual identity, tone of voice and campaign story from the webshop to the newsletters and Instagram.",

  hero: video(
    "banner-digicam-desktop",
    1280,
    720,
    "The digicam-style banner video I shot and edited for the top of piecesstores.dk",
    "Webshop banner video, shot on a digicam",
  ),

  /** Instagram results, shown between the before/after feeds. */
  instagramStats: [
    { value: "+186", label: "followers", detail: "2,873 → 3,059 during my internship, passing 3,000" },
    { value: "+25%", label: "views, week on week", detail: "during my influencer tryout campaign" },
  ],

  /** All results, as Caroline reported them. No revenue figures. */
  results: [
    { value: "3,059", label: "Instagram followers", detail: "from 2,873 (+186) during my internship" },
    { value: "+25%", label: "Instagram views, week on week", detail: "during my influencer tryout campaign" },
    { value: "40–42%", label: "newsletter open rates", detail: "consistently" },
    { value: "2,550", label: "landing page sessions in ~2 days", detail: "influencer tryout: the 4th most visited landing page that month" },
    { value: "+336%", label: "homepage sessions", detail: "1–12 Nov vs. the previous period" },
    { value: "+430%", label: "webshop searches", detail: "1–12 Nov vs. the previous period" },
  ],
  resultsNote: "Webshop traffic was driven by the campaigns and site updates I worked on, together with paid ads.",

  webshop: {
    platform: "Shopify + Clerk",
    title: "The webshop",
    text: "piecesstores.dk is where every campaign ends up, so it had to look like the rest of the brand. I set campaigns up end to end and refreshed the look with content from my own shoots.",
    points: [
      "Set up campaigns end-to-end in Shopify: themes, discounts/sales, collections, labels and scheduling in Launchpad",
      "Redesigned the webshop’s look with fresh content from my own shoots so the site matches Instagram",
      "Set up search and recommendation rules in Clerk to increase basket size",
    ],
    desktop: video(
      "theme-autumn",
      960,
      600,
      "Screen recording of piecesstores.dk on desktop: the autumn theme with new arrivals, knitwear and matching sets",
      "Autumn theme: new arrivals, shot on our own shoots",
      browser,
    ),
    mobile: [
      video("theme-partywear-mobile", 580, 960, "Screen recording of the partywear theme on a phone", "Partywear theme on mobile", { x: 0.12, y: 0.01, w: 0.8, h: 0.98 }),
      video("webshop-mobile-03", 444, 960, "Screen recording of searching the webshop on a phone, with Clerk suggestions", "Search, powered by Clerk"),
      video("banner-digicam-mobile", 840, 960, "The mobile version of the digicam banner video", "Mobile banner video"),
      video("banner-christmas-mobile", 768, 960, "Christmas banner video for mobile: tying PIECES ribbon around wrapped gifts", "Christmas banner · mobile"),
    ] as Slot[],
    themesTitle: "Campaign themes",
    themesText: "Each campaign got its own look on the webshop, built as a Shopify theme and scheduled in Launchpad.",
    themes: [
      video("theme-christmas", 960, 518, "Screen recording of the Christmas theme on piecesstores.dk: the partywear and new arrivals collections with a ‘Julebyt frem til 15/1’ banner", "Christmas theme", { x: 0.018, y: 0.095, w: 0.982, h: 0.835 }),
      video("banner-christmas-desktop", 960, 400, "Christmas banner video for desktop: tying PIECES ribbon around wrapped gifts", "Christmas banner · desktop"),
      video("theme-partywear-desktop", 960, 608, "Screen recording of the partywear theme, with the digicam banner video", "Partywear theme", { x: 0, y: 0.095, w: 1, h: 0.82 }),
      video("theme-black-friday-v2", 960, 608, "Screen recording of the Black Friday theme on piecesstores.dk: 25% off everything, new in, matching sets, partywear and trendy pieces", "Black Friday theme", { x: 0.024, y: 0.095, w: 0.976, h: 0.845 }),
      video(
        "webshop-desktop-sale",
        960,
        608,
        "Screen recording of the influencer tryout campaign on the webshop: buy 2, get 22%, and Sarah Frost’s favourites",
        "Influencer tryout campaign",
        browser,
      ),
    ] as Slot[],
    /** A custom Shop the Look block Caroline built with Shopify's AI, live on piecesstores.dk. */
    shopTheLook: {
      title: "Shop the Look",
      text: "Shopify had no block for this, so I built one. I wanted every outfit photo to link straight to the pieces in it, so I prompted Shopify’s AI step by step until we had a working Shop the Look block, and added it to the webshop’s menu.",
      points: [
        "No ready-made template existed, so I described the block to Shopify’s AI and refined it over several rounds",
        "Each look is a styled photo with its pieces beside it: thumbnail, name and price, ready to click through",
        "Works on desktop and on mobile, live on piecesstores.dk",
      ],
      desktop: video(
        "shop-the-look-desktop",
        960,
        518,
        "Screen recording of the Shop the Look page on piecesstores.dk on desktop: styled outfit photos with the products beside them, each with thumbnail, name and price",
        "Shop the Look · desktop",
        { x: 0.018, y: 0.095, w: 0.982, h: 0.835 }
      ),
      mobile: video(
        "shop-the-look-mobile",
        452,
        924,
        "Screen recording of the Shop the Look page on piecesstores.dk on a phone: outfit photos with the products listed underneath",
        "Shop the Look · mobile",
      ),
    },

    /** The webshop before Caroline started, shown next to her autumn theme as a before/after. */
    before: video(
      "theme-earlier",
      960,
      608,
      "Screen recording of piecesstores.dk before Caroline started: a burgundy ‘Tjek sæsonens nyheder’ banner, new arrivals, category tiles, sale and the footer",
      "Before I started",
      browser,
    ),
  },

  calendar: {
    platform: "Figma",
    title: "Content calendar",
    text: "Every post, story, newsletter, webshop update, discount and shoot was planned in one shared calendar, week by week, so each campaign landed on every channel at once.",
    points: [
      "Planned October to December in Figma: Instagram stories and posts, newsletters, Shopify storefront and discounts, and shoots",
      "Campaigns mapped across all channels: Mid Season Sale, the influencer tryout, Singles Day, the Vejle opening, Black Friday and Christmas",
    ],
    image: {
      type: "image",
      src: `${img}/content-calendar.jpg`,
      width: 1624,
      height: 840,
      alt: "Content calendar in Figma for October, November and December: rows for campaigns, Instagram stories, Instagram posts, newsletters, Shopify storefront, Shopify discounts and shoots",
      caption: "October to December, every channel on one board (click to zoom)",
    } as Slot,
  },

  figma: {
    platform: "Figma",
    title: "Mockups & graphics",
    text: "Before anything was built, it was mocked up in Figma: newsletter layouts, webshop banners and campaign graphics, so every channel used the same visual language.",
    board: {
      type: "image",
      src: `${img}/figma/black-friday-board.jpg`,
      width: 2317,
      height: 2400,
      alt: "Figma board with all five Black Friday newsletter mockups side by side",
      caption: "The Black Friday campaign: five newsletters mocked up in Figma before they were built in Klaviyo",
    } as Slot,
    items: [
      { type: "image", src: `${img}/figma/landing-banner.jpg`, width: 1600, height: 902, alt: "Figma design for a landing page banner: puffer and camo looks", caption: "Landing page banner" },
      { type: "image", src: `${img}/figma/story-checkmate.jpg`, width: 788, height: 1400, alt: "Figma design for an Instagram story", caption: "Instagram story" },
      { type: "image", src: `${img}/figma/g-frame9.jpg`, width: 815, height: 451, alt: "Figma newsletter block: three loungewear looks, with the middle model breaking out of the frame", caption: "Newsletter block · loungewear" },
      { type: "image", src: `${img}/figma/banner-street-looks.jpg`, width: 481, height: 212, alt: "Figma banner mockup: five winter street looks side by side", caption: "Banner mockup · winter street looks" },
      { type: "image", src: `${img}/figma/puffer-banner.jpg`, width: 1600, height: 705, alt: "Figma design for the puffer jacket page banner", caption: "Puffer page banner" },
      { type: "image", src: `${img}/figma/category-tiles.jpg`, width: 1044, height: 1400, alt: "Figma graphic: sparkles for party season", caption: "Party season graphic" },
    ] as Slot[],
    /** The denim graphic, and the full newsletter layout it was built into. */
    /** The gift guide graphic, next to the newsletter as it landed in the inbox. */
    giftGuide: {
      graphic: { type: "image", src: `${img}/figma/gift-guide.jpg`, width: 1195, height: 1400, alt: "Figma newsletter graphic: Gift Guide, a stack of PIECES-wrapped presents with black ribbon", caption: "The graphic" } as Slot,
      newsletter: video("nl-gift-guide", 960, 600, "The sent Gift Guide newsletter opened in Gmail: the graphic as the hero, a Shop Gift Guide button, product picks for Christmas gifts and shop-by-category tiles", "The newsletter, as it landed in the inbox", { x: 0.322, y: 0.215, w: 0.394, h: 0.685 }),
    },
    layout: {
      graphic: { type: "image", src: `${img}/figma/denim.jpg`, width: 1128, height: 1400, alt: "Figma newsletter graphic: dress up your denim", caption: "The graphic" } as Slot,
      newsletter: { type: "image", src: `${img}/figma/nl-mockup-denim.jpg`, width: 224, height: 1192, alt: "Full newsletter mockup in Figma: dress up your denim hero, copy, product image, shop buttons and category tiles", caption: "The full newsletter layout" } as Slot,
    },
    /** Clickable category tiles for the newsletters, built on our own shoot photos. */
    tiles: [
      { type: "image", src: `${img}/figma/t-jeans.jpg`, width: 299, height: 399, alt: "Figma newsletter tile: Shop jeans, on a photo from our own shoot", caption: "Shop jeans" },
      { type: "image", src: `${img}/figma/t-nyheder-pink.jpg`, width: 299, height: 399, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
      { type: "image", src: `${img}/figma/t-nyheder-black.jpg`, width: 172, height: 230, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
      { type: "image", src: `${img}/figma/t-jakker.jpg`, width: 299, height: 399, alt: "Figma newsletter tile: Shop jakker, on a photo from our own shoot", caption: "Shop jakker" },
      { type: "image", src: `${img}/figma/t-strik.jpg`, width: 299, height: 399, alt: "Figma newsletter tile: Shop strik, on a photo from our own shoot", caption: "Shop strik" },
      { type: "image", src: `${img}/figma/t-nyheder-stripe.jpg`, width: 172, height: 230, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
      { type: "image", src: `${img}/figma/t-nyheder-polo.jpg`, width: 299, height: 399, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
      { type: "image", src: `${img}/figma/t-strik-pink.jpg`, width: 312, height: 416, alt: "Figma newsletter tile: Shop strik, on a photo from our own shoot", caption: "Shop strik" },
      { type: "image", src: `${img}/figma/t-nyheder-lace.jpg`, width: 312, height: 416, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
      { type: "image", src: `${img}/figma/t-partywear.jpg`, width: 312, height: 415, alt: "Figma newsletter tile: Shop party wear, on a photo from our own shoot", caption: "Shop party wear" },
      { type: "image", src: `${img}/figma/t-nyheder-slip.jpg`, width: 311, height: 415, alt: "Figma newsletter tile: Shop nyheder, on a photo from our own shoot", caption: "Shop nyheder" },
    ] as Slot[],
    /** Desktop landing page banners, mocked up in Figma. */
    landing: [
      { type: "image", src: `${img}/figma/landing-brown-set.jpg`, width: 466, height: 266, alt: "Figma desktop landing page banner: two brown knit sets shot on the street", caption: "Desktop landing page · brown sets" },
      { type: "image", src: `${img}/figma/landing-blazer-lace.jpg`, width: 732, height: 369, alt: "Figma desktop landing page banner: a brown blazer look and a black lace set in the studio", caption: "Desktop landing page · blazer & lace" },
      { type: "image", src: `${img}/figma/landing-black-lace.jpg`, width: 638, height: 323, alt: "Figma desktop landing page banner: an all-black look and a black lace set by the concrete pillar", caption: "Desktop landing page · black & lace" },
    ] as Slot[],
    /** Product blocks, laid out in Figma and dropped into Klaviyo. */
    grids: [
      { type: "image", src: `${img}/figma/g-41.jpg`, width: 334, height: 306, alt: "Figma newsletter block: Product grid · outerwear & knits", caption: "Product grid · outerwear & knits" },
      { type: "image", src: `${img}/figma/g-50.jpg`, width: 334, height: 315, alt: "Figma newsletter block: Product grid · new in", caption: "Product grid · new in" },
      { type: "image", src: `${img}/figma/g-51.jpg`, width: 335, height: 315, alt: "Figma newsletter block: Product grid · partywear", caption: "Product grid · partywear" },
      { type: "image", src: `${img}/figma/g-lace.jpg`, width: 334, height: 315, alt: "Figma newsletter block: Product grid · lace", caption: "Product grid · lace" },
      { type: "image", src: `${img}/figma/g-gaver.jpg`, width: 335, height: 171, alt: "Figma newsletter block: Gift guide · gifts under 200", caption: "Gift guide · gifts under 200" },
    ] as Slot[],
  },

  newsletters: {
    platform: "Klaviyo + Figma",
    title: "Newsletters",
    text: "Three a week, from idea to send: copy, layout in Figma, imagery from our own shoots, and full campaign series built around a single story.",
    points: [
      "Planned, designed and sent 3 newsletters a week in Klaviyo + Figma, incl. full campaign series (influencer tryout, Black Friday)",
      "Open rates consistently 40–42%",
      "The influencer tryout’s landing page got 2,550 sessions in ~2 days: the 4th most visited landing page that month",
    ],
    items: [
      video("nl-sarah-frost", 960, 600, "Newsletter: Sarah Frost tryout, 22% when you buy two", "Influencer tryout · Sarah Frost", newsletterColumn),
      video("nl-black-friday", 960, 600, "Newsletter: Black Friday, 25% off everything for 24 hours", "Black Friday", newsletterColumn),
      video("nl-lace", 960, 600, "Newsletter: lace from top to toe", "Blonder fra top til tå", newsletterColumn),
      video("nl-party-season", 960, 600, "Newsletter: sparkles for party season", "Party season", newsletterColumn),
      video("nl-matching-sets", 960, 600, "Newsletter: matching sets", "Matchende sæt", newsletterColumn),
      video("nl-favourites", 960, 600, "Newsletter: find your favourites", "Find dine favoritter", newsletterColumn),
    ],
    beforeAfter: {
      before: [
        video("nl-before-sastina", 960, 600, "A PIECES newsletter from before the internship: PCSASTINA offer", "Before · summer offer", newsletterColumn),
        video("nl-before-20", 960, 600, "A PIECES newsletter from before the internship: 20% on summer styles", "Before · −20%", newsletterColumn),
      ] as Slot[],
      after: [
        video("nl-sarah-frost", 960, 600, "Newsletter: Sarah Frost tryout, 22% when you buy two", "Mine · influencer tryout", newsletterColumn),
        video("nl-black-friday", 960, 600, "Newsletter: Black Friday, 25% off everything", "Mine · Black Friday", newsletterColumn),
      ] as Slot[],
    },
  },

  instagram: {
    platform: "Instagram + Meta Business Suite",
    title: "Instagram",
    text: "I took over @piecesstoresdk and gave it one look: real people, real streets, products front and centre. Posts, stories and reels, every week.",
    points: [
      "Ran and redesigned the @piecesstoresdk Instagram: posts, stories and reels – grew from 2,873 to 3,059 followers",
      "Tracked KPIs weekly (Klaviyo, Instagram Insights, Shopify Analytics) and used AI tools (Claude, Shopify Sidekick, Klaviyo AI) to analyse results and optimise my workflow",
    ],
    stories: [
      video("stories-cyber-to-party", 444, 786, "Instagram stories on @piecesstoresdk from 30 November to 2 December: Cyber Monday 25% off, the last day for Christmas gifts, the gift guide, Shop the Look and party season looks", "Stories · Cyber Monday to party season"),
      video("stories-black-friday", 444, 960, "Black Friday Instagram stories on @piecesstoresdk: 25% off everything", "Stories · Black Friday"),
      video("stories-vejle-day", 444, 960, "Instagram stories from the Vejle opening day", "Stories · Vejle opening day"),
      video("stories-vejle-eve", 444, 960, "Instagram stories the day before the Vejle grand opening", "Stories · the day before"),
    ] as Slot[],
    before: {
      src: `${img}/feed-before-v2.jpg`,
      width: 647,
      height: 1400,
      alt: "The @piecesstoresdk feed before the internship: mixed in-store snapshots and campaign graphics",
      label: "Before",
      sub: "Summer 2026",
    },
    after: [
      {
        src: `${img}/feed-after-a.jpg`,
        width: 647,
        height: 1400,
        alt: "The top of the @piecesstoresdk feed today: partywear looks shot in the studio",
        label: "After",
        sub: "Today, my feed",
      },
      {
        src: `${img}/feed-after-b.jpg`,
        width: 647,
        height: 1400,
        alt: "Further down the @piecesstoresdk feed: street looks in knitwear and puffer jackets",
        label: "After",
        sub: "…scrolling on",
      },
    ],
  },

  shoots: {
    platform: "Canva",
    title: "Planning the shoots",
    text: "Every shoot started as a deck in Canva: outfit and photo inspiration, a reel plan, props to bring, and styled outfits for each model, product by product. Click through two of them.",
    points: [
      "Planned and styled content shoots; covered a store re-opening on site (stories, opening film, digicam footage)",
      "Built a full shoot plan for each shoot: moodboards, outfits per model, props and a shot list",
    ],
    // Pages exported from Caroline's Canva decks. Cover, notes, product lists and the brand's own
    // marketing pages are left out. Landscape moodboards first; portrait outfit pages open as spreads.
    lookbooks: [
      {
        title: "Shoot plan · 5.11 · Partywear",
        pages: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20].map((n) => {
          const landscape = n <= 9;
          return {
            src: `${img}/lookbook-party/p${String(n).padStart(2, "0")}.jpg`,
            width: landscape ? 1600 : 1131,
            height: landscape ? 900 : 1600,
            alt: `Partywear shoot plan, page ${n}`,
          };
        }),
      },
      {
        title: "Shoot plan · 13.11 · Christmas",
        pages: Array.from({ length: 24 }, (_, i) => {
          const n = i + 2;
          const landscape = n <= 7;
          return {
            src: `${img}/lookbook/p${String(n).padStart(2, "0")}.jpg`,
            width: landscape ? 1600 : 1131,
            height: landscape ? 900 : 1600,
            alt: `Christmas shoot plan, page ${n}`,
          };
        }),
      },
      {
        title: "Shoot plan · 25.11 · Christmas & extras",
        pages: Array.from({ length: 13 }, (_, i) => {
          const n = i + 2;
          const landscape = n <= 7;
          return {
            src: `${img}/lookbook-track/p${String(n).padStart(2, "0")}.jpg`,
            width: landscape ? 1600 : 1131,
            height: landscape ? 900 : 1600,
            alt: `Shoot plan for 25.11, page ${n}`,
          };
        }),
      },
    ],
  },

  /** Photos from the shoots, from the team's WeTransfer board. */
  styled: {
    title: "Styled & modelled",
    text: "I styled every look myself, and stepped in front of the camera as one of the models.",
    groups: [
      {
        label: "Me, modelling looks I styled",
        photos: [
          video("candle", 480, 600, "Caroline blowing out the candle on a little chocolate cake at the partywear shoot", "Blowing out the candle, partywear shoot"),
          shot("me-01", "Caroline in a checked shirt and wide black trousers"),
          shot("me-02", "Caroline in a black lace dress over trousers, holding a cake"),
          shot("me-03", "Caroline in a black lace set against a concrete pillar"),
          shot("me-04", "Caroline in a brown lace cami and black trousers"),
          shot("me-05", "Caroline in an olive blazer and black trousers"),
          shot("me-06", "Caroline in a sheer black dress in front of the PIECES logo wall"),
          shot("me-07", "Caroline in a black lace cami in the studio kitchen"),
          shot("me-09", "Caroline in a brown satin cami against a concrete pillar"),
          shot("me-10", "Caroline in a beige top and black trousers"),
          shot("me-11", "Caroline in a black keyhole top and beige trousers"),
          shot("me-12", "Caroline in a red tee with a jumper tied at the waist"),
          shot("me-14", "Caroline in a keyhole top, styled with beige wide trousers"),
          shot("me-15", "Caroline in a brown puffer jacket outside the office"),
          shot("me-17", "Caroline in a brown cami, arms up by the pillar"),
          shot("me-18", "Caroline in a purple lace top and beige trousers"),
          shot("me-19", "Caroline in a black lace-trim cami, close-up"),
          shot("me-20", "Caroline in a purple lace top, full look"),
          shot("me-21", "Caroline in a sheer black lace top"),
          shot("me-22", "Caroline in a striped jumper, elevator mirror selfie"),
          shot("me-23", "Caroline in a turquoise knit and wide black trousers"),
          shot("me-24", "Caroline in a lace top, hand in her hair"),
          shot("me-25", "Caroline in a black knit and brown wide trousers, mirror"),
          shot("me-26", "Caroline in a black jacket and grey trousers"),
          shot("me-27", "Caroline with a turquoise knit over her shoulders in the studio kitchen"),
          shot("me-28", "Caroline in a pink and burgundy striped knit with grey trousers"),
          shot("me-29", "Caroline in a blue striped knit with a jumper tied at the waist"),
          shot("me-30", "Caroline in a blue striped knit, arms up"),
          shot("me-31", "Caroline in a blue striped knit, close-up of the styling"),
          shot("me-32", "Caroline in a blue striped knit, mirror selfie"),
          shot("me-33", "Caroline in a navy striped knit and navy trousers"),
          shot("me-34", "Caroline in a navy striped knit, detail of the fit"),
          shot("me-35", "Caroline in a navy and pink striped knit with light jeans, mirror selfie"),
          shot("me-36", "Caroline in a navy and pink striped knit with grey joggers"),
          shot("me-37", "Caroline in a blue striped knit and brown wide trousers"),
          shot("me-38", "Caroline in a striped polo knit, close-up"),
          shot("me-39", "Caroline in a burgundy striped knit and navy trousers"),
          shot("me-40", "Caroline in a burgundy knit and white trousers"),
          shot("me-41", "Caroline in a red striped knit, mirror"),
          shot("me-42", "Caroline in a red striped polo knit, close-up"),
          shot("me-43", "Caroline in a sheer black lace set in the studio kitchen"),
          shot("me-44", "Caroline in a black sequin mini dress"),
          shot("me-45", "Caroline in a sheer black mini dress, hand on hip"),
          shot("me-46", "Caroline in a sequin mini dress and boots, holding a cake with a candle"),
          shot("me-47", "Caroline in a black halterneck top and wide trousers"),
          shot("me-48", "Caroline in a black halterneck top, hands in her hair"),
          shot("me-49", "Caroline in a lace tunic over trousers, holding the cake"),
          shot("me-50", "Caroline in a black sequin mini dress, close-up"),
          shot("me-51", "Caroline in a long faux fur coat over a lace dress"),
          shot("me-52", "Caroline in a black lace top and lace trousers"),
        ],
      },
      {
        label: "The black tracksuit, latest shoot",
        photos: [
          shot("track-01", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-02", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-03", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-04", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-05", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-06", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-07", "Caroline in the black tracksuit set by a concrete pillar"),
          shot("track-08", "Caroline in the black tracksuit set by a concrete pillar"),
        ],
      },
      {
        label: "Christmas gift shoot",
        photos: [
          shot("gift-01", "A gift box with a burgundy knit and PIECES ribbon on a steel counter"),
          shot("gift-02", "A cream knit in a gift box on the steel kitchen counter"),
          shot("gift-03", "Gift boxes with a shearling slipper, a cream knit and a striped scarf"),
          shot("gift-04", "Burgundy and cream knits tied with PIECES ribbon"),
          shot("gift-05", "PIECES gift bags with star cut-outs"),
          shot("gift-06", "An open gift box with a burgundy knit on the counter"),
          video("raw-8168", 360, 640, "Raw footage of the PIECES star gift bags", "Raw footage · gift bags"),
          video("raw-8165", 360, 640, "Raw footage of the PIECES star gift bags, close up", "Raw footage · star cut-outs"),
          video("raw-8166", 360, 640, "Raw footage panning across the PIECES gift bags", "Raw footage · the bags"),
        ],
      },
      {
        label: "Partywear shoot",
        photos: [
          shot("party-01", "Caroline modelling a partywear look she styled"),
          shot("party-02", "Caroline modelling a partywear look she styled"),
          shot("party-04", "Caroline modelling a partywear look she styled"),
          shot("party-05", "Caroline modelling a partywear look she styled"),
          shot("party-06", "Caroline modelling a partywear look she styled"),
          shot("party-07", "Caroline modelling a partywear look she styled"),
          shot("party-08", "Caroline modelling a partywear look she styled"),
          shot("party-09", "Caroline modelling a partywear look she styled"),
          shot("party-10", "Caroline modelling a partywear look she styled"),
          shot("party-11", "Caroline modelling a partywear look she styled"),
          shot("party-12", "Caroline modelling a partywear look she styled"),
          shot("party-13", "Caroline modelling a partywear look she styled"),
          shot("party-14", "Caroline modelling a partywear look she styled"),
          shot("party-15", "Caroline modelling a partywear look she styled"),
          shot("party-16", "Caroline modelling a partywear look she styled"),
          shot("party-17", "Caroline modelling a partywear look she styled"),
          shot("party-18", "Caroline modelling a partywear look she styled"),
          shot("party-19", "Caroline modelling a partywear look she styled"),
          shot("party-20", "Caroline modelling a partywear look she styled"),
          shot("party-21", "Caroline modelling a partywear look she styled"),
          shot("party-22", "Caroline modelling a partywear look she styled"),
          shot("party-23", "Caroline modelling a partywear look she styled"),
          shot("party-25", "Caroline modelling a partywear look she styled"),
          shot("party-26", "Caroline modelling a partywear look she styled"),
          shot("party-27", "Caroline modelling a partywear look she styled"),
          shot("party-28", "Caroline modelling a partywear look she styled"),
          shot("party-29", "Caroline modelling a partywear look she styled"),
          shot("party-30", "Caroline modelling a partywear look she styled"),
          shot("party-31", "Caroline modelling a partywear look she styled"),
          shot("party-32", "Caroline modelling a partywear look she styled"),
          shot("party-33", "Caroline modelling a partywear look she styled"),
          shot("party-34", "Caroline modelling a partywear look she styled"),
          shot("party-35", "Caroline modelling a partywear look she styled"),
        ],
      },
      {
        label: "Styled on our second model",
        photos: [
          shot("model-01", "Faux fur coat over a black lace dress"),
          shot("model-02", "Brown coat and knitted hood against a green door"),
          shot("model-03", "Belted brown trench coat on the street"),
          shot("model-04", "Open-back satin top and trousers"),
          shot("model-05", "Striped jumper tied over a black blazer"),
          shot("model-06", "Striped knit jumper and matching skirt"),
          shot("model-07", "Brown top with a cream jumper tied at the waist and jeans"),
          shot("model-08", "Black blazer and wide trousers, mirror selfie"),
          shot("model-09", "Striped knit over the shoulders, by the PIECES wall"),
          shot("model-10", "Black fitted top with plum barrel trousers"),
          shot("model-11", "Cream knit with lace trim"),
          shot("model-12", "Plum top and matching trousers"),
          shot("model-13", "Mauve top and dark trousers by the window"),
          shot("model-14", "Striped knit layered over a turquoise top"),
          shot("model-15", "Black and white striped knit, close up"),
          shot("model-16", "Grey striped knit with olive trousers"),
          shot("model-17", "Striped top with a jumper tied at the waist, mirror selfie"),
          shot("model-18", "Pink top and beige trousers by the PIECES wall"),
          shot("model-19", "Pale pink striped top, close up"),
          shot("model-20", "Burgundy striped knit with blue jeans"),
          shot("model-21", "Navy striped knit with dark jeans"),
          shot("model-22", "Striped knit set with a headband"),
          shot("model-23", "White raglan tee with dark jeans"),
          shot("model-24", "Green scarf over a navy knit and jeans"),
          shot("model-25", "Brown cardigan with jeans"),
          shot("model-26", "Cream polo knit with jeans"),
          shot("model-27", "Grey chunky knit with jeans"),
          shot("model-28", "Brown knit with jeans"),
          shot("model-29", "Olive satin halterneck top and trousers"),
          shot("model-30", "Black sequin lace dress, glass in hand"),
          shot("model-31", "Black strapless top with light jeans"),
          shot("model-32", "Brown sequin lace top and lace trousers"),
          shot("model-33", "Brown satin set, posed by the wall"),
          shot("model-34", "Oversized brown blazer over a sheer skirt"),
          shot("model-35", "Black sequin lace mini dress"),
          shot("model-36", "Sheer brown lace top and trousers"),
          shot("model-37", "Sheer black top from the back"),
          shot("model-38", "Black keyhole top with lace hem and light jeans"),
          shot("model-39", "Black jumpsuit with a silver tinsel boa"),
          shot("model-40", "Black lace top and velvet trousers with tinsel"),
        ],
      },
      {
        label: "Details & product",
        photos: [
          shot("detail-01", "Striped knitwear on a rail"),
          shot("detail-02", "Wrapped Christmas gifts with PIECES ribbon"),
          shot("detail-03", "Knitwear tied with ribbon on a steel counter"),
          shot("detail-04", "PIECES gift cards with star print"),
        ],
      },
    ],
  },

  digicam: {
    platform: "Digicam",
    title: "Shot on digicam",
    text: "A small, deliberately lo-fi digital camera became part of the look: grainy flash, warm colour and a bit of chaos. I shot in stores and on set, then cut it into banners, reels and stories.",
    items: [
      video("banner-digicam-mobile", 840, 960, "The digicam banner video, mobile version", "Webshop banner, mobile"),
      video("digicam-01", 640, 360, "Raw digicam footage: PIECES display in store", "Raw footage · in store"),
      { type: "image", src: `${img}/digicam/dc-01.jpg`, width: 1400, height: 1050, alt: "Digicam portrait of Caroline, warm flash", caption: "Self-portrait, on digicam" },
      video("vejle-digicam", 360, 640, "Digicam footage from the Vejle store re-opening", "Vejle re-opening"),
      video("digicam-02", 640, 360, "Raw digicam footage: knitwear on the rails", "Raw footage · the rails"),
      { type: "image", src: `${img}/digicam/dc-03.jpg`, width: 1050, height: 1400, alt: "Striped knitwear on hangers, shot on digicam", caption: "Stripes" },
      video("digicam-03", 640, 360, "Raw digicam footage: a pink faux fur stool", "Raw footage · details"),
      video("digicam-06", 640, 360, "Raw digicam footage: a black keyhole top", "Raw footage · product"),
      { type: "image", src: `${img}/digicam/dc-02.jpg`, width: 1400, height: 1050, alt: "PIECES-branded drink cans, shot on digicam", caption: "Opening day cans" },
      video("digicam-07", 640, 360, "Raw digicam footage: striped knits", "Raw footage · stripes"),
      { type: "image", src: `${img}/digicam/dc-04.jpg`, width: 1400, height: 1050, alt: "A pink faux fur stool, shot on digicam", caption: "Pink fur" },
      { type: "image", src: `${img}/digicam/dc-05.jpg`, width: 1400, height: 1050, alt: "PIECES tote bags stacked on a rail, shot on digicam", caption: "Tote bags" },
      { type: "image", src: `${img}/digicam/dc-06.jpg`, width: 1400, height: 1050, alt: "Tote bags laid out on a table of knitwear, shot on digicam", caption: "Goodie bags" },
      { type: "image", src: `${img}/digicam/dc-07.jpg`, width: 1400, height: 1050, alt: "Standing by the PIECES logo wall, shot on digicam", caption: "At the logo wall" },
      { type: "image", src: `${img}/digicam/dc-08.jpg`, width: 1400, height: 1050, alt: "Knitwear rails and folded stacks in store, shot on digicam", caption: "The knit wall" },
      { type: "image", src: `${img}/digicam/dc-09.jpg`, width: 1400, height: 1050, alt: "A 25% off table of scarves and accessories, shot on digicam", caption: "25% table" },
      { type: "image", src: `${img}/digicam/dc-10.jpg`, width: 1400, height: 1050, alt: "Striped knits on the rail with 25% signs, shot on digicam", caption: "Stripes on sale" },
      { type: "image", src: `${img}/digicam/dc-11.jpg`, width: 1400, height: 1050, alt: "Two pink faux fur stools, shot on digicam", caption: "Fur stools" },
      { type: "image", src: `${img}/digicam/dc-12.jpg`, width: 1400, height: 1050, alt: "The pink ring hanger up close, shot on digicam", caption: "Ring hanger" },
      { type: "image", src: `${img}/digicam/dc-13.jpg`, width: 1400, height: 1050, alt: "Holding the pink ring hanger in a striped knit, shot on digicam", caption: "Ring hanger, in hand" },
      { type: "image", src: `${img}/digicam/dc-14.jpg`, width: 1400, height: 1050, alt: "A tray of illustrated postcards, shot on digicam", caption: "Postcards" },
      { type: "image", src: `${img}/digicam/dc-15.jpg`, width: 1050, height: 1400, alt: "A tote bag printed with a playful slogan, shot on digicam", caption: "Tote slogan" },
      { type: "image", src: `${img}/digicam/dc-17.jpg`, width: 1400, height: 1050, alt: "A cream knit in a gift box, shot on digicam", caption: "Gift box" },
      { type: "image", src: `${img}/digicam/dc-18.jpg`, width: 1050, height: 1400, alt: "Holding a stack of wrapped gifts in the studio kitchen, shot on digicam", caption: "Gifts in hand" },
      { type: "image", src: `${img}/digicam/dc-19.jpg`, width: 1400, height: 1050, alt: "Gift boxes from above: slippers, knits and ribbon, shot on digicam", caption: "Gifts from above" },
      { type: "image", src: `${img}/digicam/dc-20.jpg`, width: 1400, height: 1050, alt: "A burgundy knit in a gift box, shot on digicam", caption: "Burgundy knit" },
      { type: "image", src: `${img}/digicam/dc-21.jpg`, width: 1400, height: 1050, alt: "Open gift boxes on the steel counter, shot on digicam", caption: "Open boxes" },
      { type: "image", src: `${img}/digicam/dc-22.jpg`, width: 1400, height: 1050, alt: "A burgundy scarf spilling out of a gift box, shot on digicam", caption: "Burgundy scarf" },
      { type: "image", src: `${img}/digicam/dc-23.jpg`, width: 1050, height: 1400, alt: "Holding wrapped gifts in the studio, shot on digicam", caption: "Christmas gifts" },
      { type: "image", src: `${img}/digicam/dc-24.jpg`, width: 1400, height: 1050, alt: "PIECES gift bags with star cut-outs, shot on digicam", caption: "Star bags" },
      { type: "image", src: `${img}/digicam/dc-25.jpg`, width: 1400, height: 1050, alt: "Three PIECES gift bags on the counter, shot on digicam", caption: "Gift bags" },
      { type: "image", src: `${img}/digicam/dc-26.jpg`, width: 1400, height: 1050, alt: "A PIECES gift bag with a navy star, close up, shot on digicam", caption: "Navy star" },
      { type: "image", src: `${img}/digicam/dc-27.jpg`, width: 1400, height: 1050, alt: "Wrapped gifts with shearling slippers from above, shot on digicam", caption: "Wrapped & ready" },
      { type: "image", src: `${img}/digicam/dc-28.jpg`, width: 1050, height: 1400, alt: "A small gift box on the steel shelf, shot on digicam", caption: "Small gift" },
    ] as Slot[],
  },

  reopening: {
    platform: "On site, Vejle",
    title: "Store re-opening",
    text: "When the Vejle store re-opened, I was there to cover it: stories before and on the day, an opening film and digicam footage, so the online channels felt the opening too.",
    points: [
      "Covered the re-opening on site: Instagram stories before and on the day, the opening film and digicam footage",
      "Edited the footage into reels for @piecesstoresdk the same week",
    ],
    items: [
      video("vejle-opening-film", 540, 960, "The opening film from the Vejle store re-opening", "The opening film"),
      { type: "image", src: `${img}/store-logo.jpg`, width: 1600, height: 1200, alt: "The PIECES logo on the wall of the re-opened store", caption: "The new store" },
      { type: "image", src: `${img}/vejle/vejle-02.jpg`, width: 1050, height: 1400, alt: "Pink faux fur stools in the fitting room", caption: "Fitting room details" },
      { type: "image", src: `${img}/vejle/vejle-06.jpg`, width: 1400, height: 1050, alt: "Striped knitwear on the rails with 25% signs, shot on digicam", caption: "Opening offers, on digicam" },
      { type: "image", src: `${img}/vejle/vejle-03.jpg`, width: 1050, height: 1400, alt: "PIECES tote bag: sorry for being so cute and funny", caption: "The tote bag" },
      { type: "image", src: `${img}/vejle/vejle-01.jpg`, width: 1400, height: 1050, alt: "A pink faux fur bench in the new store", caption: "The pink bench" },
      { type: "image", src: `${img}/vejle/vejle-05.jpg`, width: 1400, height: 1050, alt: "PIECES-branded drinks and snacks for opening day", caption: "Opening day treats" },
      reel("vejle-store-walk", "Walking through the re-opened Vejle store", "Walk-through"),
      reel("vejle-tables", "Knitwear tables in the new store", "The tables"),
      { type: "image", src: `${img}/vejle/vejle-04.jpg`, width: 1050, height: 1400, alt: "PIECES gift cards in a lace-print box", caption: "Gift cards" },
      { type: "image", src: `${img}/vejle/vejle-07.jpg`, width: 1400, height: 1050, alt: "A 25% box of scarves and accessories, shot on digicam", caption: "Accessories, on digicam" },
      reel("vejle-digicam", "Digicam footage from the Vejle store re-opening", "Digicam footage"),
      { type: "image", src: `${img}/vejle/vejle-08.jpg`, width: 1050, height: 1400, alt: "A pink mirror in the fitting area", caption: "Mirror, mirror" },
      { type: "image", src: `${img}/vejle/vejle-10.jpg`, width: 1400, height: 1050, alt: "The new store interior", caption: "The new store" },
      { type: "image", src: `${img}/vejle/vejle-09.jpg`, width: 1050, height: 1400, alt: "Holding the pink ring hanger next to the fur stools", caption: "Details" },
      reel("vejle-mirror", "The pink mirror and striped knits", "Mirror & stripes"),
      reel("vejle-rails", "Rails of knitwear with 25% signs", "Opening offers"),
      reel("vejle-ring-wall", "The pink ring on the pegboard wall", "Details"),
      video("stories-vejle-eve", 444, 960, "Instagram stories the day before the Vejle grand opening", "Stories · the day before"),
      video("stories-vejle-day", 444, 960, "Instagram stories from the Vejle opening day: we’re officially open", "Stories · opening day"),
    ] as Slot[],
  },

  reels: {
    platform: "CapCut",
    title: "Reels: organic & paid",
    text: "Every product got two edits: an organic reel for the feed, and a tighter, text-led version made for paid social – Meta ads on Instagram and Facebook.",
    organic: [
      reel("reel-christmas-gifts", "Reel: wrapping PIECES Christmas gifts with branded ribbon", "Christmas gifts"),
      reel("reel-pcjabina", "Reel: the PCJABINA look, dynamic edit", "PCJABINA"),
      reel("reel-all-looks", "Reel: “Hvilket look er dig?” – all the looks from the shoot", "Which look is you?"),
      reel("reel-grey-tracksuit", "Reel: Caroline in the grey tracksuit set on the street", "The grey tracksuit"),
      reel("reel-party-black-dress", "Reel: “Fødselsdag, julefrokost eller nytår?” in a black lace dress", "Party season"),
      reel("reel-balaclava", "Reel: knitted balaclava in four colours", "Balaclava, four colours"),
      reel("reel-street-sets", "Reel: matching grey and black sets on the street", "Matching sets"),
      reel("reel-lace-new-year", "Reel: “Blonder til nytår”, lace for New Year’s Eve", "Lace for New Year’s"),
      reel("reel-party-jacket", "Reel: “Den perfekte jakke til festen”, faux fur coat", "The party jacket"),
      reel("reel-look-mesh", "Organic reel: a sheer mesh top and wide trousers", "Mesh look"),
      reel("reel-faux-fur", "Organic reel: the long faux fur coat", "Faux fur coat"),
      reel("reel-look-satin", "Organic reel: a satin cami look", "Satin look"),
      reel("reel-mesh-set", "Organic reel: the lace mesh set", "Lace mesh set"),
      reel("reel-everyday-purple", "Organic reel: purple trousers and a black top", "Everyday · purple"),
      reel("reel-look-beige", "Organic reel: beige trousers and a lace top", "Beige trousers"),
      reel("reel-everyday-knit", "Organic reel: a grey knit and dark jeans", "Everyday · knit"),
      reel("reel-look-jackets", "Organic reel: jackets for the season", "Jackets"),
      reel("reel-striped-trousers", "Organic reel: stripes and tailored trousers", "Stripes & tailoring"),
      reel("reel-pcrebekka", "Organic reel: the PCREBEKKA knitted headwear, styled with a brown coat", "PCREBEKKA headwear"),
      reel("reel-everyday-stripes", "Reel from the everyday series: stripes", "Everyday · stripes"),
      reel("reel-everyday-knit-set", "Reel from the everyday series: the knitted set", "Everyday · knitted set"),
      reel("reel-everyday-blazer", "Reel from the everyday series: blazer and skirt", "Everyday · blazer & skirt"),
      video("carousel-puffer-colours", 512, 640, "Carousel video: the puffer jacket changing colour", "Carousel · colour change"),
    ],
    paid: [
      reel("ad-christmas-gifts", "Meta ad: “Find julegaven hos PIECES”, holding a wrapped gift", "Ad · Christmas gifts"),
      reel("ad-party-black-dress", "Meta ad: the black lace party dress", "Ad · party dress"),
      reel("ad-puffer-colours", "Meta ad: the puffer jacket in four colours", "Ad · puffer colours"),
      reel("ad-pcbee-6s", "Meta ad: six-second cut for the PCBEE long coat", "Ad · 6-second cut"),
      reel("ad-lace", "Meta ad: lace for New Year’s Eve", "Ad · lace"),
      reel("ad-bomber", "Meta ad: the brown bomber jacket", "Ad · bomber"),
      reel("ad-all-looks", "Meta ad: all the looks from the shoot", "Ad · all looks"),
      reel("ad-faux-fur", "Meta ad: the long faux fur coat", "Ad · faux fur"),
      reel("ad-satin-blouse", "Meta ad: the satin blouse", "Ad · satin blouse"),
      reel("ad-knitted-set", "Meta ad: the knitted set", "Ad · knitted set"),
      reel("ad-everyday-purple", "Meta ad: purple trousers, everyday styling", "Ad · purple"),
      reel("ad-camo", "Meta ad: the PCMARTINE camo jacket", "Ad · camo jacket"),
      reel("ad-stripes", "Meta ad: stripes and tailored trousers", "Ad · stripes"),
      reel("ad-satin-look", "Meta ad: a satin look", "Ad · satin look"),
      reel("ad-everyday-layering", "Meta ad from the everyday series: layering", "Ad · layering"),
      reel("ad-everyday-all-looks", "Meta ad from the everyday series: all the looks", "Ad · all looks"),
      reel("ad-brown-dress", "Meta ad: PCEVITA sequin dress for the Christmas party", "Ad · sequin dress"),
      reel("ad-party-outerwear", "Meta ad: outerwear for party season", "Ad · party outerwear"),
      reel("ad-mesh-set", "Meta ad: the mesh set, from Christmas party to New Year", "Ad · mesh set"),
      reel("ad-mesh-look", "Meta ad: mesh favourites", "Ad · mesh favourites"),
      reel("ad-beige-trousers-v2", "Meta ad: PCOLIVIA pleated trousers in beige", "Ad · beige trousers"),
      reel("ad-jackets", "Meta ad: jackets for the cold season", "Ad · jackets"),
      reel("ad-striped-trousers", "Meta ad: striped suit trousers styled", "Ad · striped trousers"),
    ],
  },

  tools: ["Shopify", "Figma", "Klaviyo", "Instagram", "Claude", "Canva", "Clerk", "Meta Business Suite", "CapCut", "Notion"],
};
