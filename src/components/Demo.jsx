import { useState } from "react";
import { DEMO, EVIDENT, LINKS } from "../data.js";

/** Evident's example speech, set large. Choosing a marked claim shows its verdict and colours the whole section. */
export default function Demo() {
  const [chosen, setChosen] = useState(0);
  const claim = DEMO.claims[chosen];

  return (
    <section id="evident" data-tone={claim.tone}>
      <div className="lead">
        <h2>Evident checks what people say.</h2>
        <p>Pick a marked claim.</p>
      </div>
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
      <div className="verdict">
        <div className="answer" aria-live="polite">
          <strong key={chosen}>{claim.verdict}</strong>
          <p>
            {claim.why}{" "}
            <a href={`https://en.wikipedia.org/wiki/${claim.source.replaceAll(" ", "_")}`} target="_blank" rel="noopener noreferrer">Source: Wikipedia</a>
          </p>
        </div>
        <div className="about">
          <p>
            It finds the factual claims in debates, podcasts, videos and text, then checks each one against
            Wikipedia. It can also listen through your microphone and check claims as they are made.
          </p>
          <p className="stack">{EVIDENT.stack.join(", ")}</p>
          <p className="links"><a href={LINKS.evident} target="_blank" rel="noopener noreferrer">Evident code on GitHub</a></p>
        </div>
      </div>
    </section>
  );
}
