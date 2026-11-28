import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Work />
      <Services />
      <Process />
      <About />
      <Contact />
    </main>
  );
}
