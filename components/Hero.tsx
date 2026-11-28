import { IconArrowDown, IconArrowUpRight } from "@/components/Icons";
import { LiveReel } from "@/components/LiveReel";
import { Magnetic } from "@/components/Magnetic";
import { projects } from "@/lib/projects";

const facts = [
  { value: "2016", label: "Shipping for the web since" },
  { value: String(projects.length).padStart(2, "0"), label: "Live products below" },
  { value: "EN · PL", label: "Working languages" },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-glow hero-glow-a" />
        <span className="hero-glow hero-glow-b" />
        <span className="hero-grid" />
      </div>

      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="status hero-in" style={{ "--d": "0.1s" } as React.CSSProperties}>
            <span className="status-dot" aria-hidden="true" />
            Open to new projects · Warsaw, working worldwide
          </p>

          <h1 className="hero-title" aria-label="Andrzej Nowak">
            <span className="sweep" data-text="Andrzej" style={{ "--d": "0.35s" } as React.CSSProperties}>
              Andrzej
            </span>
            <span className="hero-title-row">
              <span className="sweep" data-text="Nowak" style={{ "--d": "1.15s" } as React.CSSProperties}>
                Nowak
              </span>
              <i className="hero-square" aria-hidden="true" />
            </span>
          </h1>

          <p className="hero-lead hero-in" style={{ "--d": "0.9s" } as React.CSSProperties}>
            Senior full-stack engineer building <em>SaaS, AI products</em> and web apps, with a
            speciality in premium Shopify commerce.
          </p>

          <div className="hero-actions hero-in" style={{ "--d": "1.1s" } as React.CSSProperties}>
            <a href="#work" className="btn btn-accent">
              <Magnetic>
                See live work <IconArrowDown className="btn-icon" />
              </Magnetic>
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Magnetic>
                Start a project <IconArrowUpRight className="btn-icon" />
              </Magnetic>
            </a>
          </div>

          <dl className="hero-facts hero-in" style={{ "--d": "1.3s" } as React.CSSProperties}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual hero-in" style={{ "--d": "0.5s" } as React.CSSProperties}>
          <div className="avatar">
            <span className="avatar-spin" aria-hidden="true" />
            <span className="avatar-orbit" aria-hidden="true" />
            <img src="/portrait.jpg" alt="Andrzej Nowak" width={800} height={800} />
          </div>

          <div className="float-card float-a">
            <span className="float-kicker">Building</span>
            <strong>SaaS · AI products</strong>
            <span className="float-sub">Next.js · Node · FastAPI</span>
          </div>

          <LiveReel />

          <div className="float-card float-c">
            <span className="float-kicker">Speciality</span>
            <strong>Shopify · Headless</strong>
            <span className="float-sub">Themes, apps, storefronts</span>
          </div>
        </div>
      </div>

      <a href="#work" className="scroll-cue" aria-label="Scroll to work">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
