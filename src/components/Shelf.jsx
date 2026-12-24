import { useRef, useState } from "react";
import { MORE } from "../data.js";

// A photo named after the project (src/assets/projects/freight.webp and so on) shows on its card.
const photos = import.meta.glob("../assets/projects/*.webp", { eager: true, import: "default" });

/** The smaller projects, side by side. Swipe, scroll, or use the arrows. */
export default function Shelf() {
  const row = useRef(null);
  const [edge, setEdge] = useState("start");

  function move(by) {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current.scrollBy({ left: by * (row.current.firstElementChild.offsetWidth + 20), behavior: calm ? "auto" : "smooth" });
  }
  function look() {
    const { scrollLeft, scrollWidth, clientWidth } = row.current;
    setEdge(scrollLeft < 8 ? "start" : scrollLeft > scrollWidth - clientWidth - 8 ? "end" : "");
  }

  return (
    <>
      <div className="shelf-head">
        <h2>More projects</h2>
        <p className="arrows">
          <button type="button" aria-label="Previous projects" disabled={edge === "start"} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="More projects" disabled={edge === "end"} onClick={() => move(1)}>→</button>
        </p>
      </div>
      <ul className="cards" ref={row} onScroll={look}>
        {MORE.map((p) => (
          <li key={p.name}>
            {photos[`../assets/projects/${p.photo}.webp`] && (
              <img src={photos[`../assets/projects/${p.photo}.webp`]} alt="" width="800" height="525" loading="lazy" decoding="async" />
            )}
            <h3><a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
            <p>{p.text}</p>
            <p className="stack">{p.stack.join(", ")}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
