import { useEffect, useRef, useState } from "react";
import poster from "../assets/room.webp";

const PINS = [
  ["evident", "Evident"],
  ["moviesphere", "MovieSphere"],
  ["more", "More projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["contact", "Contact"],
];

/** The 3D room behind the page. A still picture shows until it is ready, or for good without WebGL. */
export default function Room() {
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // `?still` shows only the room, for scripts/poster.mjs to photograph.
    const still = window.location.search === "?still";
    document.documentElement.toggleAttribute("data-still", still);
    let stop, gone = false;
    import("../room/scene.js")
      .then(({ createRoom }) => {
        if (gone) return;
        stop = createRoom(canvas.current, {
          still,
          onReady: () => setReady(true),
          onTime: (time) => { document.getElementById("time").textContent = time; },
        });
      })
      .catch((error) => console.warn("Showing the still room, 3D did not start:", error));
    return () => { gone = true; stop?.(); };
  }, []);

  return (
    <div className="room" data-ready={ready || undefined}>
      <img src={poster} alt="" width="1366" height="768" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
      <nav className="pins" aria-label="Things in the room">
        {PINS.map(([id, label]) => <a key={id} href={`#${id}`} data-pin={id}>{label}</a>)}
      </nav>
    </div>
  );
}
