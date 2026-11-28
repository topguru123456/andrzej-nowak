"use client";

import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { IconCheck, IconCopy } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Socials } from "@/components/Socials";
import { profile } from "@/lib/profile";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-panel">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-intro">
            <p className="eyebrow">
              <span className="eyebrow-index">05</span>
              <span className="eyebrow-line" aria-hidden="true" />
              Contact
            </p>
            <h2 id="contact-title">
              Have a project in mind? <em>Let&apos;s make it exceptional.</em>
            </h2>
            <p className="contact-text">
              Tell me about the brand and what you want to build. I reply personally, usually with a
              few questions and a first idea of how I would approach it.
            </p>

            <div className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" onClick={copy} aria-label="Copy email address" className="copy-button">
                {copied ? <IconCheck /> : <IconCopy />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <Socials withLabels />
          </div>

          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
