"use client";

import { FormEvent, useState } from "react";
import { IconArrowUpRight } from "@/components/Icons";
import { profile } from "@/lib/profile";

const topics = ["SaaS / web app", "AI product", "Shopify store", "Shopify app", "Web app rescue", "Something else"];

export function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);
  const [note, setNote] = useState("");
  const [error, setError] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setError(true);
      setNote("Please add your name, email and a few words about the project.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError(true);
      setNote("That email address doesn't look right.");
      return;
    }

    const subject = `${topic} — project enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nProject: ${topic}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setError(false);
    setNote("Your email app should open with the message ready to send.");
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <fieldset className="form-topics">
        <legend>What are we building?</legend>
        <div>
          {topics.map((item) => (
            <label key={item} className={item === topic ? "is-on" : undefined}>
              <input type="radio" name="topic" value={item} checked={item === topic} onChange={() => setTopic(item)} />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-row">
        <label className="field">
          <span>Your name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Jane Doe" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="jane@brand.com" required />
        </label>
      </div>

      <label className="field">
        <span>Project details</span>
        <textarea
          name="message"
          rows={5}
          placeholder="A few lines about the brand, the goal and the timeline."
          required
        />
      </label>

      <div className="form-foot">
        <button className="btn btn-accent" type="submit">
          Send message <IconArrowUpRight className="btn-icon" />
        </button>
        <p className={`form-note${error ? " is-error" : ""}`} role="status">
          {note || "Opens your email app. Nothing is stored on this site."}
        </p>
      </div>
    </form>
  );
}
