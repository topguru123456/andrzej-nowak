"use client";

import { useState } from "react";
import { signatureHtml, signatureText } from "@/lib/signature";

function wrapped(html: string) {
  return `<!DOCTYPE html><html><body><!--StartFragment-->${html}<!--EndFragment--></body></html>`;
}

export function SignatureCopy() {
  const [state, setState] = useState<"idle" | "copied" | "selected">("idle");

  async function copy() {
    const html = wrapped(signatureHtml);
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([signatureText], { type: "text/plain" }),
        }),
      ]);
      setState("copied");
    } catch {
      const node = document.getElementById("signature-live");
      const selection = window.getSelection();
      if (!node || !selection) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      setState("selected");
    }
    window.setTimeout(() => setState("idle"), 2400);
  }

  const label = state === "copied" ? "Copied" : state === "selected" ? "Selected — press Ctrl+C" : "Copy signature";

  return (
    <div className="signature-block">
      <div className="signature-sheet" id="signature-live" dangerouslySetInnerHTML={{ __html: signatureHtml }} />
      <div className="signature-actions">
        <button type="button" className="btn btn-accent" onClick={copy}>
          {label}
        </button>
        <p className="signature-note">Paste it into Gmail, Outlook or Apple Mail. No images, so nothing is left blank.</p>
      </div>
      <details className="signature-source">
        <summary>HTML source, if a client asks for it</summary>
        <pre>{signatureHtml}</pre>
      </details>
    </div>
  );
}
