"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { IconCheck } from "@/components/Icons";
import { SectionHead } from "@/components/SectionHead";
import { services, type Service } from "@/lib/services";

function ServiceCard({
  service,
  index,
  total,
  progress,
}: {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.035]);
  const dim = useTransform(progress, [start, start + 1 / total], [0, index === total - 1 ? 0 : 0.35]);

  return (
    <div className="service-slot" style={{ "--i": index } as React.CSSProperties}>
      <motion.article className="service-card" style={reduce ? undefined : { scale }}>
        <div className="service-copy">
          <p className="service-count">
            <span>{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </p>
          <h3>{service.title}</h3>
          <p className="service-tagline">{service.tagline}</p>
          <p className="service-body">{service.body}</p>
          <ul className="service-points">
            {service.points.map((point) => (
              <li key={point}>
                <IconCheck />
                {point}
              </li>
            ))}
          </ul>
          <ul className="chips" aria-label="Stack">
            {service.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <figure className="service-media">
          <img src={service.image} alt={`${service.title} interface concept`} width={1448} height={1086} loading="lazy" />
        </figure>
        {reduce ? null : <motion.span className="service-dim" style={{ opacity: dim }} aria-hidden="true" />}
      </motion.article>
    </div>
  );
}

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          id="services-title"
          index="02"
          label="Services"
          title={
            <>
              What I build, <em>end to end.</em>
            </>
          }
          intro="From the first commit to launch: SaaS platforms, AI tools, payment flows and apps that need rescuing. And Shopify, my speciality, for brands that want more than a theme."
        />
        <div className="service-stack" ref={ref}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
              total={services.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
