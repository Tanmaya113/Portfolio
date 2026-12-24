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
i, b { position: absolute; left: 960px; top: 315px; transform: translate(-50%, -50%); border-radius: 50%; }
b { width: 500px; height: 500px; background: conic-gradient(from 200deg, transparent 8%, #2b9dff 62%, #6cbcff 78%, transparent 79%); mask: radial-gradient(closest-side, transparent 97.4%, #000 97.8%); }
h1 { position: absolute; left: 72px; bottom: 262px; font-size: 104px; line-height: .98; font-weight: 800; letter-spacing: -.045em; }
p { position: absolute; left: 76px; bottom: 190px; font-size: 34px; line-height: 1.2; }
</style>${band(700, "#0a111d")}${band(462, "radial-gradient(circle at 62% 30%, #15294a, #0c1524 62%)")}<b></b>
<h1>Tanmaya<br>Raghuwanshi</h1><p>Web apps and machine learning</p>`);
  // Headless Chrome paints less than the window it is given, so ask for more and crop.
  execFileSync(chrome, ["--headless=new", "--hide-scrollbars", `--user-data-dir=${join(tmp, "profile")}`, "--window-size=1216,740", `--screenshot=${png}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60_000 });
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-vf", "crop=1200:630:0:0", "-q:v", "3", join(root, "public/og.jpg")]);
  console.log("public/og.jpg");
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
