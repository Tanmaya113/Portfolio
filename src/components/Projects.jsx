import { useState } from "react";
import { MORE } from "../data.js";

// Photos are named after the project: src/assets/projects/freight.webp and so on.
const photos = import.meta.glob("../assets/projects/*.webp", { eager: true, import: "default" });

/** Five tall photographs. One is open at a time; the others wait as narrow strips. */
export default function Projects() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="strips">
      {MORE.map((p, i) => (
        <li key={p.name} data-open={i === open || undefined}>
          <img src={photos[`../assets/projects/${p.photo}.webp`]} alt="" width="800" height="525" loading="lazy" decoding="async" />
          <h3><button type="button" aria-expanded={i === open} aria-controls={`about-${p.photo}`} onClick={() => setOpen(i)}>{p.name}</button></h3>
          <div id={`about-${p.photo}`} hidden={i !== open}>
            <p>{p.text}</p>
            <p className="stack">{p.stack.join(", ")}</p>
            <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name} code on GitHub</a>
          </div>
        </li>
      ))}
    </ul>
  );
}
