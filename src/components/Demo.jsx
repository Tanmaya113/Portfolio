import { useState } from "react";
import { DEMO } from "../data.js";

/** Evident's example speech. Each marked claim is a button that shows its verdict. */
export default function Demo() {
  const [chosen, setChosen] = useState(0);
  const claim = DEMO.claims[chosen];

  return (
    <div className="demo" role="group" aria-label="Try Evident">
      <p className="hint">Pick a marked claim to check it.</p>
      <p className="speech">
        {DEMO.text.map((part) => (typeof part === "string" ? part : (
          // A real <button> cannot wrap across lines like the text around it.
          <span key={part.claim} role="button" tabIndex={0} data-tone={DEMO.claims[part.claim].tone} aria-pressed={part.claim === chosen}
            onClick={() => setChosen(part.claim)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setChosen(part.claim); } }}>
            {part.text}
          </span>
        )))}
      </p>
      <div className="verdict" data-tone={claim.tone} aria-live="polite">
        <strong>{claim.verdict}</strong>
        <p>
          {claim.why}{" "}
          <a href={`https://en.wikipedia.org/wiki/${claim.source.replaceAll(" ", "_")}`} target="_blank" rel="noopener noreferrer">Source: Wikipedia</a>
        </p>
      </div>
    </div>
  );
}
