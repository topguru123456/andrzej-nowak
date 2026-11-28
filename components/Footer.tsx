"use client";

import { useEffect, useState } from "react";
import { IconArrowUpRight } from "@/components/Icons";
import { Socials } from "@/components/Socials";
import { profile } from "@/lib/profile";
import { scrollToTop } from "@/lib/scroll";

function useWarsawTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: profile.timezone,
      }).format(new Date());
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Footer() {
  const time = useWarsawTime();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="footer-pitch">
            SaaS, AI products and premium commerce, <em>built in Warsaw.</em>
          </p>
          <a href="#contact" className="btn btn-light">
            Start a project <IconArrowUpRight className="btn-icon" />
          </a>
        </div>

        <p className="footer-word" aria-hidden="true">
          Andrzej Nowak<i />
        </p>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Andrzej Nowak</p>
          <p suppressHydrationWarning>Warsaw {time ? `· ${time}` : ""}</p>
          <Socials />
          <button type="button" className="to-top" onClick={() => scrollToTop(true)}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
