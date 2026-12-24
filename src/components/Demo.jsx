import { useState } from "react";
import { DEMO } from "../data.js";
import brain from "../assets/photos/evident-0.webp";
import wall from "../assets/photos/evident-1.webp";
import everest from "../assets/photos/evident-2.webp";

const SCREENS = [brain, wall, everest];

/** Evident's example speech. Picking a claim swaps the photograph of the monitor. */
export default function Demo({ children }) {
  const [chosen, setChosen] = useState(0);
  const claim = DEMO.claims[chosen];

  return (
    <>
      <div className="photo stack-of">
        {SCREENS.map((src, i) => (
          <img key={src} src={src} data-on={i === chosen || undefined} width="1200" height="880" loading="lazy" decoding="async"
            alt={i === chosen ? `A monitor running Evident. It marks the claim and says: ${claim.verdict}.` : ""} />
        ))}
      </div>
      <div className="words">
        {children}
        <div className="demo">
          <p>Pick a claim and watch the monitor.</p>
          <ul>
            {DEMO.text.filter((part) => part.text).map((part) => (
              <li key={part.claim}>
                <button type="button" aria-pressed={part.claim === chosen} onClick={() => setChosen(part.claim)}>
                  {part.text[0].toUpperCase() + part.text.slice(1)}
                </button>
              </li>
            ))}
          </ul>
          <p className="verdict" data-tone={claim.tone} aria-live="polite">
            <strong>{claim.verdict}.</strong> {claim.why}{" "}
            <a href={`https://en.wikipedia.org/wiki/${claim.source.replaceAll(" ", "_")}`} target="_blank" rel="noopener noreferrer">
              Source: Wikipedia
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
