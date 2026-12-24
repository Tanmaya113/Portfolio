// Photographs the 3D room for src/assets/room.webp (shown while 3D loads) and public/og.png (link previews).
// Run `npm run build` first, and again afterwards. Needs Chrome (or CHROME=path) and ffmpeg.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { preview } from "vite";

const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.");
const root = fileURLToPath(new URL("..", import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), "poster-"));

// Headless Chrome paints less than the window it is given, so ask for more and crop.
async function shoot(url, w, h, out, ...quality) {
  const png = join(tmp, "shot.png");
  await new Promise((done, fail) => {
    const args = ["--headless=new", "--enable-unsafe-swiftshader", "--hide-scrollbars", `--user-data-dir=${join(tmp, "profile")}`, `--window-size=${w + 16},${h + 110}`, "--virtual-time-budget=12000", `--screenshot=${png}`, url];
    spawn(chrome, args, { stdio: "ignore", timeout: 60_000 }).on("exit", done).on("error", fail);
  });
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-vf", `crop=${w}:${h}:0:0`, ...quality, join(root, out)]);
  rmSync(png);
  console.log(out);
}

const server = await preview({ root, preview: { port: 4199, strictPort: true } });
try {
  // A common laptop size, where the picture and the 3D room then line up exactly.
  await shoot("http://localhost:4199/?still", 1366, 768, "src/assets/room.webp", "-q:v", "72");

  const data = (file) => readFileSync(join(root, file)).toString("base64");
  const page = join(tmp, "og.html");
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: SG; src: url(data:font/woff2;base64,${data("node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2")}); font-weight: 400 900; }
* { margin: 0; }
body { background: #081a1d url(data:image/webp;base64,${data("src/assets/room.webp")}) -20px 34px / 1240px auto no-repeat; color: #fff6e6; font-family: SG; padding: 34px 48px; }
h1 { font-size: 80px; line-height: 1; font-weight: 850; letter-spacing: -.045em; }
p { font-size: 32px; line-height: 1.25; position: absolute; left: 50px; top: 520px; }
</style><h1>Tanmaya Raghuwanshi</h1><p>Web apps and machine learning,<br>usually late at night.</p>`);
  await shoot(pathToFileURL(page).href, 1200, 630, "public/og.png");
} finally {
  await server.close();
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exit(0);
