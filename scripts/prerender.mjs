// Writes the rendered page into dist/index.html, so it can be read before (or without) JavaScript.
import { createHash } from "node:crypto";
import { copyFileSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const file = new URL("../dist/index.html", import.meta.url);
const { render } = await import("../dist-ssr/entry-server.js");
let html = readFileSync(file, "utf8");

// Chat apps keep a preview picture for as long as its address stays the same, so the address carries a hash of the picture.
const picture = new URL("../dist/og.jpg", import.meta.url);
const name = `og-${createHash("sha256").update(readFileSync(picture)).digest("hex").slice(0, 10)}.jpg`;
if (!html.includes("/og.jpg")) throw new Error("dist/index.html does not mention og.jpg");
copyFileSync(picture, new URL(`../dist/${name}`, import.meta.url));
html = html.replaceAll("/og.jpg", `/${name}`);

const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error("dist/index.html has no empty #root to fill");
writeFileSync(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true });
