import { useState } from "react";
import { CLAIMS, PERSON, RESUMES, STATEMENT } from "../data.js";

/** The opening line. Picking a marked claim shows its verdict and source. */
export default function Statement() {
  const [id, setId] = useState("facts");
  const claim = CLAIMS[id];
  const external = claim.source.href.startsWith("http");

  return (
    <section className="hero wrap" aria-labelledby="hello">
      <h1 id="hello">I’m {PERSON.name}, a software and machine learning developer.</h1>
      <p className="statement">
        {STATEMENT.map((part) =>
          typeof part === "string" ? part : (
            // A <button> can't break across lines like the text around it, so this is a span.
            <span
              key={part.id} role="button" tabIndex={0} data-tone={CLAIMS[part.id].tone}
              aria-pressed={part.id === id} aria-controls="verdict" onClick={() => setId(part.id)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                setId(part.id);
              }}
            >
              {part.text}
            </span>
          )
        )}
      </p>
      <div className="check">
        <div id="verdict" className="verdict" data-tone={claim.tone} aria-live="polite">
          <strong>{claim.verdict}</strong>
          <p>{claim.why}</p>
          <p>
            <a href={claim.source.href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
              {claim.source.label}
            </a>
            {claim.note && <small>{claim.note}</small>}
          </p>
        </div>
        <p className="hint">Pick any marked claim to check it.</p>
      </div>
      <p className="actions">
        <a className="btn solid" href={RESUMES.sde} target="_blank" rel="noopener noreferrer">Software résumé</a>
        <a className="btn" href={RESUMES.ml} target="_blank" rel="noopener noreferrer">AI / ML résumé</a>
        <a className="btn" href={`mailto:${PERSON.email}`}>Email me</a>
      </p>
    </section>
  );
}
