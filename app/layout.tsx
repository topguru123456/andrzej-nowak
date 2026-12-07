import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Newsreader } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { profile } from "@/lib/profile";
import "./globals.css";

const sans = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const themeBoot = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://andrzejnowak.dev"),
  title: "Andrzej Nowak — Senior Full-Stack Engineer · SaaS, AI & Shopify",
  description: profile.description,
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Andrzej Nowak — Senior Full-Stack Engineer · SaaS, AI & Shopify",
    description: profile.description,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Andrzej Nowak, senior full-stack engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
      </head>
      <body>
        <a className="skip" href="#work">
          Skip to content
        </a>
        <JsonLd />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
