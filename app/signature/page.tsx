import type { Metadata } from "next";
import { SignatureCopy } from "@/components/SignatureCopy";

export const metadata: Metadata = {
  title: "Email signature — Andrzej Nowak",
  robots: { index: false, follow: false },
};

export default function SignaturePage() {
  return (
    <main className="signature-page">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-index">AN</span>
          <span className="eyebrow-line" aria-hidden="true" />
          Email signature
        </p>
        <h1>Written, not pasted from a template.</h1>
        <p className="signature-lead">
          The same mark as the site, set in type that every email client already has. Copy it once and it stays sharp
          under your name.
        </p>
        <SignatureCopy />
      </div>
    </main>
  );
}
