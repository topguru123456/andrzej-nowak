"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IconArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { kinds, projects, type Project, type ProjectKind } from "@/lib/projects";

function track(event: React.PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
  el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
  el.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
}

function reset(event: React.PointerEvent<HTMLAnchorElement>) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

function Case({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      layout
      className="case"
      style={{ "--tint": project.tint } as React.CSSProperties}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        className="case-media"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.name}, ${project.domain}, in a new tab`}
        onPointerMove={track}
        onPointerLeave={reset}
      >
        <img className="case-glow" src={project.image} alt="" aria-hidden="true" width={1448} height={1086} loading="lazy" />
        <span className="case-frame">
          <img
            className="case-img"
            src={project.image}
            alt={`${project.name} showcase`}
            width={1448}
            height={1086}
            loading="lazy"
          />
          <span className="case-sheen" aria-hidden="true" />
        </span>
        <span className="case-cursor" aria-hidden="true">
          Visit <IconArrowUpRight />
        </span>
      </a>

      <div className="case-info">
        <p className="case-top">
          <span className="case-no">{String(index + 1).padStart(2, "0")}</span>
          <span className="case-type">{project.type}</span>
          <span className="case-sector">{project.sector}</span>
        </p>
        <h3>{project.name}</h3>
        <p className="case-summary">{project.summary}</p>
        <p className="case-foot">
          <span>{project.place}</span>
          <a className="link-arrow" href={project.url} target="_blank" rel="noreferrer">
            {project.domain}
            <IconArrowUpRight />
          </a>
        </p>
      </div>
    </motion.li>
  );
}

export function Work() {
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const shown = kind === "all" ? projects : projects.filter((project) => project.kind === kind);

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          index="01"
          label="Selected work"
          title={
            <>
              Products people use, <em>live today.</em>
            </>
          }
          intro="SaaS and AI platforms, websites and Shopify stores for brands in the UK, Switzerland and Taiwan. Shopify is a speciality, not the limit."
        />

        <Reveal className="work-filter" delay={0.1}>
          <div role="group" aria-label="Filter work">
            {kinds.map((item) => {
              const count = item.id === "all" ? projects.length : projects.filter((p) => p.kind === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="filter-chip"
                  aria-pressed={kind === item.id}
                  onClick={() => setKind(item.id)}
                >
                  {kind === item.id ? (
                    <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                  ) : null}
                  <span className="filter-label">{item.label}</span>
                  <sup>{String(count).padStart(2, "0")}</sup>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ol className="cases" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <Case key={project.slug} project={project} index={projects.indexOf(project)} />
            ))}
          </AnimatePresence>
        </motion.ol>
      </div>
    </section>
  );
}
