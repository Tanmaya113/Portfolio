import { useState } from "react";
import { DEMO } from "../data.js";
import { tell } from "../room/bus.js";

/** Evident's example speech. The monitor in the room marks the same claim. */
export default function Demo() {
  const [chosen, setChosen] = useState(0);
  const claim = DEMO.claims[chosen];

  function choose(i) {
    setChosen(i);
    tell("claim", i);
  }

  return (
    <div className="demo">
      <p>Pick a claim. The monitor checks it with you.</p>
      <ul>
        {DEMO.text.filter((part) => part.text).map((part) => (
          <li key={part.claim}>
            <button type="button" aria-pressed={part.claim === chosen} onClick={() => choose(part.claim)}>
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
  );
}
