// Photographs the 3D room in studio/ for src/assets/photos/ and public/og.jpg. Needs Chrome (or CHROME=path).
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.");
const root = fileURLToPath(new URL("..", import.meta.url));
const profile = mkdtempSync(join(tmpdir(), "photos-"));

let finish;
const finished = new Promise((done, fail) => {
  finish = done;
  setTimeout(() => fail(new Error("The studio did not finish in 90 seconds.")), 90_000).unref();
});
const saver = {
  name: "save-photos",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (req.method !== "POST") return next();
      const path = new URL(req.url, "http://x").searchParams.get("path");
      if (req.url === "/done") finish();
      else if (/^(src\/assets\/photos\/[\w-]+\.webp|public\/og\.jpg)$/.test(path)) {
        const parts = [];
        for await (const part of req) parts.push(part);
        const body = Buffer.concat(parts);
        mkdirSync(dirname(join(root, path)), { recursive: true });
        writeFileSync(join(root, path), body);
        console.log(path, `${Math.round(body.length / 1024)} KB`);
      }
      res.end();
    });
  },
};

const server = await createServer({ root, plugins: [saver], server: { host: "127.0.0.1", port: 4199, strictPort: true, hmr: false }, optimizeDeps: { entries: ["studio/index.html"] } });
await server.listen();
const browser = spawn(chrome, ["--headless=new", "--enable-unsafe-swiftshader", `--user-data-dir=${profile}`, "http://127.0.0.1:4199/studio/"], { stdio: "ignore" });
try {
  await finished;
} finally {
  const closed = new Promise((done) => browser.on("exit", done));
  browser.kill();
  await closed;
  await server.close();
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* Chrome still holds a file; the system clears temp files */ }
}
process.exit(0);
