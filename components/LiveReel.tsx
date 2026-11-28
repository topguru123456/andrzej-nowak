"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { IconArrowUpRight } from "@/components/Icons";
import { projects } from "@/lib/projects";

const DURATION = 3600;

/** A short, varied rotation: product, AI, web, commerce. */
const reel = ["aqryl", "craftad", "galilee", "styrkr", "funkfirm"].map(
  (slug) => projects.find((project) => project.slug === slug)!,
);

export function LiveReel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % reel.length), DURATION);
    return () => window.clearInterval(id);
  }, [reduce]);

  const project = reel[index];

  return (
    <a
      className="float-card live-reel"
      href={project.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} is live at ${project.domain}. Opens in a new tab.`}
      style={{ "--tint": project.tint, "--reel": `${DURATION}ms` } as React.CSSProperties}
    >
      <span className="reel-head">
        <span className="float-live">
          <span className="status-dot" aria-hidden="true" /> Live now
        </span>
        <span className="reel-count" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
          <i> / {String(reel.length).padStart(2, "0")}</i>
        </span>
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={project.slug}
          className="reel-body"
          initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.25 } }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <strong>{project.name}</strong>
          <span className="reel-type">{project.type}</span>
          <span className="reel-domain">
            {project.domain} <IconArrowUpRight />
          </span>
        </motion.span>
      </AnimatePresence>

      <span className="reel-track" aria-hidden="true">
        {reduce ? <i className="is-full" /> : <i key={index} />}
      </span>
    </a>
  );
}
