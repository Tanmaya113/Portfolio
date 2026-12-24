// Takes every picture the site uses and hands it to scripts/photos.mjs, which saves it.
import "@fontsource-variable/schibsted-grotesk";
import { openStudio } from "./scene.js";

const PHOTOS = {
  "room-night": { view: "room", w: 840, h: 840 },
  "window-dawn": { view: "window", w: 840, h: 840, morning: 1, minutes: 370 },
  "evident-0": { view: "evident", w: 1200, h: 880, claim: 0 },
  "evident-1": { view: "evident", w: 1200, h: 880, claim: 1 },
  "evident-2": { view: "evident", w: 1200, h: 880, claim: 2 },
  moviesphere: { view: "moviesphere", w: 1200, h: 880 },
  shelf: { view: "shelf", w: 1000, h: 740 },
  freight: { view: "freight", w: 640, h: 420 },
  cricauction: { view: "cricauction", w: 640, h: 420 },
  moviemind: { view: "moviemind", w: 640, h: 420 },
  auralysis: { view: "auralysis", w: 640, h: 420 },
  netsnoop: { view: "netsnoop", w: 640, h: 420 },
};

async function save(path, canvas, type) {
  document.body.append(canvas);
  const blob = await new Promise((done) => canvas.toBlob(done, type, 0.84));
  await fetch(`/save?path=${path}`, { method: "POST", body: blob });
}

const photograph = await openStudio();
for (const [name, shot] of Object.entries(PHOTOS)) await save(`src/assets/photos/${name}.webp`, photograph(shot), "image/webp");

// The picture shown when someone shares the link.
const og = photograph({ view: "wide", w: 1200, h: 675 });
const card = Object.assign(document.createElement("canvas"), { width: 1200, height: 630 });
const ctx = card.getContext("2d");
ctx.fillStyle = "#081a1d";
ctx.fillRect(0, 0, 1200, 630);
ctx.drawImage(og, 0, 45);
ctx.fillStyle = "#fff6e6";
ctx.letterSpacing = "-3.5px";
ctx.font = '850 80px "Schibsted Grotesk Variable"';
ctx.fillText("Tanmaya Raghuwanshi", 48, 104);
ctx.letterSpacing = "0px";
ctx.font = '500 32px "Schibsted Grotesk Variable"';
ctx.fillText("Web apps and machine learning,", 50, 550);
ctx.fillText("usually late at night.", 50, 590);
await save("public/og.jpg", card, "image/jpeg");
await fetch("/done", { method: "POST" });
