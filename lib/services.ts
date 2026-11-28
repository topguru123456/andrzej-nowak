export type Service = {
  slug: string;
  title: string;
  tagline: string;
  body: string;
  points: string[];
  stack: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "ai-saas",
    title: "AI SaaS Applications",
    tagline: "Assistants that show their sources.",
    body: "Products where AI does real work for real people: meeting notes, answers from your own documents, support that knows the order history.",
    points: [
      "Speech-to-text and meeting summaries",
      "Chat with your documents, with citations",
      "Streaming interfaces that feel instant",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Whisper"],
    image: "/services/ai-saas.webp",
  },
  {
    slug: "shopify-themes",
    title: "Shopify Theme Development",
    tagline: "Figma to Shopify. Premium storefronts.",
    body: "Custom themes that look like your brand, not like a theme. Built so your team can change sections, campaigns and collections without calling a developer.",
    points: [
      "Pixel-faithful builds from Figma",
      "Online Store 2.0 sections your team can edit",
      "Fast, accessible product and collection pages",
    ],
    stack: ["Liquid", "JavaScript", "Shopify CLI"],
    image: "/services/shopify-themes.webp",
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Automation",
    tagline: "Agents that draft, and wait for approval.",
    body: "Workflows that read the inbox, classify the request, update the CRM and prepare the reply, with a person approving anything that matters.",
    points: [
      "Email and ticket triage",
      "Human-in-the-loop approvals",
      "Integrations with the tools you already use",
    ],
    stack: ["Node.js", "Python", "Kafka"],
    image: "/services/ai-agents.webp",
  },
  {
    slug: "headless",
    title: "Headless Shopify",
    tagline: "Shopify underneath. Your own front end on top.",
    body: "For brands whose storefront has more to say than a theme allows. Shopify keeps the catalog and checkout, and a custom front end carries the story.",
    points: [
      "Next.js storefronts on the Storefront API",
      "Editorial pages, motion and rich product views",
      "Performance budgets from day one",
    ],
    stack: ["Next.js", "TypeScript", "Storefront API"],
    image: "/services/headless.webp",
  },
  {
    slug: "fintech",
    title: "Fintech & Payments",
    tagline: "Money movement, made calm.",
    body: "Checkouts, transaction timelines and routing dashboards that make a complicated system feel simple and trustworthy to the person using it.",
    points: [
      "Checkout and payment method flows",
      "Transaction states people can follow",
      "Operations and routing dashboards",
    ],
    stack: ["React", "TypeScript", "Laravel", "C#"],
    image: "/services/fintech.webp",
  },
  {
    slug: "shopify-apps",
    title: "Shopify App Development",
    tagline: "Custom apps. Connected commerce.",
    body: "When the app store does not have it, I build it. Private and public apps that keep the shop, the warehouse and the rest of your stack in agreement.",
    points: [
      "Inventory, ERP and fulfilment sync",
      "Admin extensions and merchant dashboards",
      "Webhooks and background jobs that do not drop orders",
    ],
    stack: ["React", "Node.js", "GraphQL Admin API"],
    image: "/services/shopify-apps.webp",
  },
  {
    slug: "rescue",
    title: "Web App Rescue",
    tagline: "Bug fixes & performance optimization.",
    body: "The app works, mostly. Pages refetch forever, filters lag, the launch is next week. I find the cause, fix it properly and leave tests behind.",
    points: [
      "Profiling, audits and a clear diagnosis",
      "Render and data-fetching fixes",
      "Core Web Vitals and regression tests",
    ],
    stack: ["React", "Vue", "Angular", "Node.js"],
    image: "/services/rescue.webp",
  },
];

export const steps = [
  {
    title: "Discovery",
    body: "A call about goals, audience and constraints. You leave with a clear scope, a plan and an honest estimate.",
  },
  {
    title: "Design & architecture",
    body: "Your Figma files, or mine, turned into a component plan and a technical approach that fits the business.",
  },
  {
    title: "Build in the open",
    body: "Short cycles with preview links, so you see real progress along the way instead of a big reveal at the end.",
  },
  {
    title: "Launch & care",
    body: "QA, speed checks and a clean handover. I stay around for the fixes, and for the next feature.",
  },
];

export const experience: { years: string; org: string; role?: string; text: string; now?: boolean }[] = [
  {
    years: "2023 — Now",
    org: "Independent",
    role: "Senior full-stack developer",
    text: "SaaS and AI products, fintech and commerce, including Shopify stores and apps, directly with founders, brands and studios.",
    now: true,
  },
  {
    years: "2021 — 2023",
    org: "Cognizant",
    text: "React, Angular, Vue and Node for enterprise products. Testing, performance and Google Merchant integrations.",
  },
  {
    years: "2018 — 2021",
    org: "Fellowmind",
    text: "Hotel administration in React, migrations off Backbone and jQuery, delivery on CircleCI, Docker and AWS.",
  },
  {
    years: "2016 — 2018",
    org: "Fream",
    text: "Angular and the MEAN stack, including a component library used by a Citi team and mortgage software.",
  },
];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "AI products",
  "Shopify",
  "FastAPI",
  "Headless commerce",
  "PostgreSQL",
  "Flutter",
  "Vue",
  "Laravel",
  "Liquid",
];
