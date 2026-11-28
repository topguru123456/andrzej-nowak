export type ProjectKind = "commerce" | "product" | "web";

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  kind: ProjectKind;
  type: string;
  sector: string;
  place: string;
  summary: string;
  image: string;
  /** Brand colour used for the ambient glow behind the showcase. */
  tint: string;
};

export const kinds: { id: ProjectKind | "all"; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "product", label: "SaaS & AI" },
  { id: "commerce", label: "Shopify" },
  { id: "web", label: "Web" },
];

export const projects: Project[] = [
  {
    slug: "aqryl",
    name: "aqryl",
    domain: "aqryl.app",
    url: "https://aqryl.app/",
    kind: "product",
    type: "SaaS platform",
    sector: "Trading analytics",
    place: "Web · mobile web",
    summary:
      "A trading journal and performance analytics platform. Structured trade entries, calendars, risk views and dashboards that stay calm and legible on a desktop and on a phone.",
    image: "/work/aqryl.webp",
    tint: "#2f6bff",
  },
  {
    slug: "styrkr",
    name: "Styrkr",
    domain: "styrkr.com",
    url: "https://styrkr.com/",
    kind: "commerce",
    type: "Shopify store",
    sector: "Endurance nutrition",
    place: "United Kingdom",
    summary:
      "Gels, bars and drinks for athletes who train long. A fast, campaign-ready store that moves people from a launch banner straight into the basket.",
    image: "/work/styrkr.webp",
    tint: "#c8f031",
  },
  {
    slug: "craftad",
    name: "CraftAd",
    domain: "app.craftad.ai",
    url: "https://app.craftad.ai/",
    kind: "product",
    type: "AI SaaS",
    sector: "Ad creative",
    place: "Hebrew · right-to-left",
    summary:
      "A whole creative department in one system. Templates, quick ad design and campaign-ready formats for marketing teams, in a fully right-to-left interface.",
    image: "/work/craftad.webp",
    tint: "#ff3d9a",
  },
  {
    slug: "irini",
    name: "IRINI Studio",
    domain: "irinistudio.com",
    url: "https://www.irinistudio.com/en",
    kind: "commerce",
    type: "Shopify store",
    sector: "Ethical fine jewelry",
    place: "St. Gallen · Athens",
    summary:
      "Handmade jewelry in recycled gold and silver. A quiet, image-led storefront where the pieces do the talking, with bridal and custom work alongside the shop.",
    image: "/work/irini.webp",
    tint: "#d8b48a",
  },
  {
    slug: "galilee",
    name: "Galilee Tours",
    domain: "galilee.com.tw",
    url: "https://www.galilee.com.tw/",
    kind: "web",
    type: "Web platform",
    sector: "Travel",
    place: "Taiwan",
    summary:
      "A Taiwanese tour operator celebrating thirty years. Journeys to Europe, Japan and a hundred countries, honeymoon series, seasonal campaigns and travel talks, all in one site.",
    image: "/work/galilee.webp",
    tint: "#3fae49",
  },
  {
    slug: "funkfirm",
    name: "The Funk Firm",
    domain: "thefunkfirm.co.uk",
    url: "https://thefunkfirm.co.uk/",
    kind: "commerce",
    type: "Shopify store",
    sector: "High-end audio",
    place: "Newhaven, UK",
    summary:
      "Turntable upgrades engineered in Britain. An editorial store for objects with a point of view, closer to the master tape and far from the usual hi-fi noise.",
    image: "/work/funkfirm.webp",
    tint: "#e9b91c",
  },
  {
    slug: "stauffacher",
    name: "Optik am Stauffacher",
    domain: "optikamstauffacher.ch",
    url: "https://www.optikamstauffacher.ch/",
    kind: "web",
    type: "Website",
    sector: "Independent optician",
    place: "Zürich",
    summary:
      "Swiss eyewear with character. The site carries the atmosphere of the shop on Badenerstrasse, its independent brands and a reason to visit in person.",
    image: "/work/stauffacher.webp",
    tint: "#e0a73c",
  },
];
