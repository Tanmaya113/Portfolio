// Pictures drawn on canvases and used as textures: screens, notes, book spines, the view outside.
import { CanvasTexture, SRGBColorSpace } from "three";

const FONT = '"Schibsted Grotesk Variable", system-ui, sans-serif';
const MONO = 'ui-monospace, "Cascadia Mono", Menlo, Consolas, monospace';

export function canvas(w, h, draw) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const ctx = el.getContext("2d");
  const texture = new CanvasTexture(el);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const paint = (...args) => {
    ctx.clearRect(0, 0, w, h);
    draw(ctx, ...args);
    texture.needsUpdate = true;
  };
  return { texture, paint };
}

// Same "random" city on every visit.
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function sky(ctx, dawn) {
  const { width: w, height: h } = ctx.canvas;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  (dawn ? ["#5f8fc4", "#f3a98c", "#ffd9a0"] : ["#0a1a3c", "#1d3a6b", "#3d5f8f"]).forEach((c, i) => g.addColorStop(i * 0.42, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const r = seeded(7);
  if (dawn) {
    ctx.fillStyle = "#fff3cf";
    ctx.beginPath();
    ctx.arc(w * 0.62, h * 0.66, w * 0.13, 0, 7);
    ctx.fill();
  } else {
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 60; i++) ctx.fillRect(r() * w, r() * h * 0.5, 2, 2);
    ctx.fillStyle = "#f7f0d8";
    ctx.beginPath();
    ctx.arc(w * 0.7, h * 0.2, w * 0.075, 0, 7);
    ctx.fill();
  }
  const rows = dawn ? ["#d98d84", "#8d5f78", "#4b3f5e"] : ["#25456f", "#162c50", "#0b1830"];
  rows.forEach((color, row) => {
    const b = seeded(31 + row);
    for (let x = -10; x < w; ) {
      const bw = 34 + b() * 46;
      const top = h * (0.55 + row * 0.12) + b() * h * 0.15;
      ctx.fillStyle = color;
      ctx.fillRect(x, top, bw + 1, h);
      if (row > 0) {
        for (let y = top + 10; y < h; y += 15) {
          for (let wx = x + 7; wx < x + bw - 9; wx += 13) {
            if (b() < (dawn ? 0.08 : 0.3)) {
              ctx.fillStyle = "#ffd88a";
              ctx.fillRect(wx, y, 6, 8);
            }
          }
        }
      }
      x += bw;
    }
  });
}

const MARKS = { true: "#aeeec5", partly: "#ffe487", false: "#ffbdbf" };

/** The monitor: Evident checking a speech. `sweep` (0 to 1) draws the marker over the chosen claim. */
export function evident(ctx, demo, chosen, sweep) {
  const { width: w } = ctx.canvas;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, ctx.canvas.height);
  ctx.fillStyle = "#2340d9";
  ctx.fillRect(0, 0, w, 74);
  ctx.fillStyle = "#fff";
  ctx.font = `750 36px ${FONT}`;
  ctx.fillText("Evident", 44, 50);

  ctx.font = `600 39px ${FONT}`;
  const words = demo.text.flatMap((part) => {
    const claim = typeof part === "string" ? -1 : part.claim;
    return (claim < 0 ? part : part.text).split(/(?<= )/).filter(Boolean).map((word) => ({ word, claim }));
  });
  let x = 44, y = 140;
  for (const { word, claim } of words) {
    const width = ctx.measureText(word).width;
    if (x + width > w - 40) { x = 44; y += 56; }
    if (claim >= 0) {
      ctx.fillStyle = MARKS[demo.claims[claim].tone];
      ctx.globalAlpha = claim === chosen ? 1 : 0.45;
      ctx.fillRect(x - 3, y - 35, (width + 4) * (claim === chosen ? sweep : 1), 46);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = "#131a33";
    ctx.fillText(word, x, y);
    x += width;
  }
  const c = demo.claims[chosen];
  ctx.fillStyle = MARKS[c.tone];
  ctx.fillRect(0, 452, w, 140);
  ctx.fillStyle = "#131a33";
  ctx.font = `750 60px ${FONT}`;
  ctx.fillText(c.verdict, 44, 542);
}

export function laptop(ctx, lines, cursor) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = "#0b1517";
  ctx.fillRect(0, 0, w, h);
  ctx.font = `26px ${MONO}`;
  const shown = lines.slice(-9);
  shown.forEach((line, i) => {
    ctx.fillStyle = line.startsWith("$") ? "#8ff0b4" : "#d5e3e0";
    ctx.fillText(line.slice(0, 44), 28, 50 + i * 38);
  });
  ctx.fillStyle = "#8ff0b4";
  ctx.fillText(`$ ${cursor ? "▍" : ""}`, 28, 50 + shown.length * 38);
}

export function spine(ctx, text, color, ink) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 26, w, 5);
  ctx.fillRect(0, h - 31, w, 5);
  ctx.translate(w / 2, h / 2);
  ctx.rotate(Math.PI / 2);
  let size = w * 0.62;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  do ctx.font = `700 ${size--}px ${FONT}`; while (ctx.measureText(text).width > h - 90);
  ctx.fillText(text, 0, 3);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

export function note(ctx, { title, lines, color }) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#1b1b1f";
  ctx.font = `750 52px ${FONT}`;
  ctx.fillText(title, 32, 92, w - 64);
  ctx.font = `500 33px ${FONT}`;
  lines.forEach((line, i) => ctx.fillText(line, 32, 152 + i * 46, w - 64));
}
