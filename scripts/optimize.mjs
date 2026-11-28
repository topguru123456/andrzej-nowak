import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const services = [
  ["Luxury Shopify Fashion Case Study.png", "shopify-themes"],
  ["Shopify App Development Showcase.png", "shopify-apps"],
  ["Headless Shopify Fashion Interface.png", "headless"],
  ["AI SaaS Meeting Assistant Dashboard.png", "ai-saas"],
  ["AI Agents Workflow Automation Mockup.png", "ai-agents"],
  ["Fintech Payment Interface Concepts.png", "fintech"],
  ["Web App Rescue_ Costa Living.png", "rescue"],
];

await mkdir("public/services", { recursive: true });
for (const [file, slug] of services) {
  await sharp(file).resize({ width: 1448 }).webp({ quality: 84 }).toFile(`public/services/${slug}.webp`);
  console.log("ok", slug);
}

await sharp("Andrzej Nowak Interface Portfolio.png")
  .resize(1200, 630, { fit: "cover", position: "left" })
  .jpeg({ quality: 86 })
  .toFile("public/og.jpg");
console.log("ok og");
