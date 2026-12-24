// Makes public/og.jpg, the picture shown when someone shares the link. Needs Chrome (or CHROME=path) and ffmpeg.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.");
const root = fileURLToPath(new URL("..", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "og-"));
const data = (file) => readFileSync(join(root, file)).toString("base64");
const band = (size, colour) => `<i style="width:${size}px;height:${size}px;background:${colour}"></i>`;

try {
  const page = join(tmp, "og.html"), png = join(tmp, "og.png");
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: SG; src: url(data:font/woff2;base64,${data("node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2")}); font-weight: 400 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; position: relative; overflow: hidden; background: #06080d; color: #f1f5fb; font-family: SG; }
i, b, img { position: absolute; left: 910px; top: 315px; transform: translate(-50%, -50%); border-radius: 50%; }
img { width: 440px; }
b { width: 470px; height: 470px; background: conic-gradient(from 200deg, transparent 8%, #2b9dff 62%, #6cbcff 78%, transparent 79%); mask: radial-gradient(closest-side, transparent 97.6%, #000 98%); }
h1 { position: absolute; left: 64px; top: 186px; font-size: 86px; line-height: .95; font-weight: 800; letter-spacing: -.045em; }
p { position: absolute; left: 68px; top: 380px; font-size: 34px; line-height: 1.3; }
</style>${band(1360, "#080c14")}${band(960, "#0b111c")}${band(620, "#0f1828")}<b></b><img src="data:image/webp;base64,${data("src/assets/me.webp")}">
<h1>Tanmaya<br>Raghuwanshi</h1><p>Web apps and<br>machine learning</p>`);
  // Headless Chrome paints less than the window it is given, so ask for more and crop.
  execFileSync(chrome, ["--headless=new", "--hide-scrollbars", `--user-data-dir=${join(tmp, "profile")}`, "--window-size=1216,740", `--screenshot=${png}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60_000 });
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-vf", "crop=1200:630:0:0", "-q:v", "3", join(root, "public/og.jpg")]);
  console.log("public/og.jpg");
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
