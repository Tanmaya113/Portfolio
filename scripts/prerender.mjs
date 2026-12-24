// Writes the rendered page into dist/index.html, so it can be read before (or without) JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const file = new URL("../dist/index.html", import.meta.url);
const { render } = await import("../dist-ssr/entry-server.js");
const html = readFileSync(file, "utf8");
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error("dist/index.html has no empty #root to fill");
writeFileSync(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true });
