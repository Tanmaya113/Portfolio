// Prints both résumés to public/*.pdf and the link preview image to public/og.png.
// Needs Chrome or Edge. Set CHROME to its path if it isn't found.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LINKS, PERSON, RESUMES, SITE } from "../src/data.js";

const PHONE = "+91 8827670270";

const EDUCATION = {
  title: "Manipal University Jaipur", right: "2023 – 2027",
  sub: "B.Tech, Information Technology (Machine Learning)", subRight: "CGPA: 8.54/10",
};
const ACHIEVEMENTS = [
  "Dean’s List, with a best semester GPA of 9.14",
  "Top 10% in a national coding contest with 100,000+ participants",
  "Solved 130+ data structures and algorithms problems on GeeksforGeeks",
];
const cavebeats = (title, points) => ({ title, right: "Dec 2025 – Jan 2026", sub: "CaveBeats Technologies", points });
const DEVSAMAGRI = {
  title: "Full Stack Developer, Founding Team", right: "Jun 2025 – Aug 2025", sub: "Devsamagri (Remote)",
  points: [
    "Co-led, with the founder, the migration from Shopify to a custom MERN store with 200+ products and 50+ active customers.",
    "Designed REST APIs for inventory, order processing and payments on a modular backend.",
    "Optimized database operations and shipped features to production.",
  ],
};
const evident = (sub, points) => ({ title: "Evident", tag: sub, right: "Next.js, NestJS, TypeScript, PostgreSQL, Docker", links: [["Code", LINKS.evident]], points });
const moviesphere = (sub, points) => ({ title: "MovieSphere", tag: sub, right: "Node.js, Express, MongoDB, Python", links: [["Live", LINKS.moviesphere], ["Code", LINKS.moviesphereCode]], points });
const FREIGHT = {
  title: "Freight Rate Prediction", tag: "Machine Learning Assessment", right: "LightGBM, XGBoost, scikit-learn",
  links: [["Code", `${PERSON.github}/Test-results-ENA/tree/main/Ml_assesment`]],
};
const CRIC = {
  title: "CricAuction", tag: "Real-Time Auction Platform", right: "React, Express, Socket.IO, MongoDB",
  links: [["Code", `${PERSON.github}/CricAuction`]],
  points: ["Built a live IPL-style auction with server-controlled bidding and timer, synced to every team over WebSockets, with a lock that prevents conflicting bids."],
};

const DOCS = [
  {
    file: RESUMES.sde, title: "Software Engineer Résumé",
    summary: "Final-year B.Tech IT student and full-stack developer with two industry roles. Builds and ships web applications with TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL and MongoDB, with automated tests, CI and Docker. Also builds the machine learning features inside them.",
    skills: [
      ["Languages", "Python, TypeScript, JavaScript, Java, C/C++, SQL"],
      ["Backend", "Node.js, NestJS, Express.js, REST APIs, Microservices, WebSockets"],
      ["Frontend", "React.js, Next.js, Tailwind CSS, HTML, CSS"],
      ["Databases", "PostgreSQL, MongoDB, MySQL, Prisma ORM"],
      ["DevOps & Tools", "Docker, Git, GitHub Actions, Linux, Postman, VS Code"],
      ["Machine Learning", "Recommendation Systems, LLM Integration, RAG, PyTorch, TensorFlow, Scikit-learn"],
    ],
    experience: [
      cavebeats("Full Stack Development Intern", [
        "Delivered production MERN applications for 5+ client engagements, from React frontends to Node.js services.",
        "Developed secure REST APIs, authentication modules and MongoDB data models for business applications.",
        "Built responsive, cross-browser interfaces and deployed to multiple production environments with cross-functional teams.",
        "Prepared datasets and evaluated recommendation models for an early-stage voice-first dating platform.",
      ]),
      DEVSAMAGRI,
    ],
    projects: [
      evident("Fact-Checking Platform", [
        "Built a full-stack platform that finds factual claims in live speech, media uploads and text, and checks them against Wikipedia.",
        "Designed a modular NestJS and Prisma backend in a Turborepo monorepo, with background jobs that resume after a restart.",
        "Set up GitHub Actions for linting, type checks, builds and 190+ automated tests, and a one-command Docker Compose deployment.",
        "Added per-user data isolation, data export, permanent deletion and revocable public reports.",
      ]),
      moviesphere("Movie Recommendation Platform", [
        "Built and deployed a film and TV platform on the TMDB API with search, watchlists, reviews and ratings, serving 50+ active users.",
        "Secured it with bcrypt, HTTP-only sessions, rate limiting and a strict content security policy, backed by 50+ automated tests.",
        "Shipped a recommender that covers 2,803 films and explains each pick, trained in Python and served by Node.js.",
      ]),
      CRIC,
    ],
  },
  {
    file: RESUMES.ml, title: "AI and Machine Learning Engineer Résumé",
    summary: "Final-year B.Tech IT student specializing in machine learning, with two industry roles. Builds recommenders, forecasting models and LLM pipelines with retrieval (RAG), evaluates them on held-out data, and ships them inside full-stack products with Python, TypeScript, Node.js, NestJS and PostgreSQL.",
    skills: [
      ["Machine Learning", "Recommendation Systems, Deep Learning, NLP, PyTorch, TensorFlow, Scikit-learn, LightGBM, XGBoost"],
      ["LLMs", "Retrieval-Augmented Generation (RAG), Structured Prompting, OpenAI, Gemini and Groq APIs"],
      ["Languages", "Python, TypeScript, JavaScript, Java, C/C++, SQL"],
      ["Web", "Node.js, NestJS, Express.js, Flask, REST APIs, React.js, Next.js, Tailwind CSS"],
      ["Data & Tools", "PostgreSQL, MongoDB, MySQL, Prisma ORM, Docker, Git, GitHub Actions, Linux, Postman"],
    ],
    experience: [
      cavebeats("AI & Full Stack Development Intern", [
        "Prepared training datasets, evaluated recommendation algorithms and analyzed user behavior for matchmaking on a voice-first dating platform.",
        "Delivered production MERN applications for 5+ client engagements, from React frontends to Node.js services.",
        "Developed secure REST APIs, authentication modules and MongoDB data models for business applications.",
      ]),
      DEVSAMAGRI,
    ],
    projects: [
      evident("LLM Fact-Checking with Retrieval", [
        "Built a pipeline that transcribes speech, extracts and normalizes claims, retrieves evidence from Wikipedia and returns one of six explained verdicts.",
        "Reduced the risk of invented sources by letting the model cite only retrieved passages, and capped confidence at 60% when none support a verdict.",
        "Made the AI provider swappable between Groq, Gemini and OpenAI, with request pacing and transcripts passed as marked data to resist prompt injection.",
        "Set up GitHub Actions for linting, type checks, builds and 190+ automated tests.",
      ]),
      moviesphere("Explainable Movie Recommender", [
        "Trained an EASE collaborative filtering model on MovieLens covering 2,803 films. Catalogue recall@10 was 0.15 against 0.09 for a popularity baseline (25 held-out users).",
        "Combined it with TMDB similarity, language and genre signals to cover new releases and non-English films.",
        "Deployed it in a live platform with watchlists, reviews and ratings, serving 50+ active users with a reason for each pick.",
      ]),
      { ...FREIGHT, points: [
        "Predicted freight prices with a LightGBM, XGBoost and ExtraTrees ensemble on 55 engineered features: 2.97% MAPE and 0.98 R² on two held-out months, using time-series cross-validation.",
      ] },
    ],
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const link = ([label, href]) => `<a href="${esc(href)}">${esc(label)}</a>`;
const entry = (e) => `<article>
  <div class="row"><h3>${esc(e.title)}${e.tag ? `<span>, ${esc(e.tag)}</span>` : ""}${e.links ? ` <small>(${e.links.map(link).join(", ")})</small>` : ""}</h3><p>${esc(e.right)}</p></div>
  ${e.sub ? `<div class="row sub"><p>${esc(e.sub)}</p>${e.subRight ? `<p>${esc(e.subRight)}</p>` : ""}</div>` : ""}
  ${e.points ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
</article>`;
const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;

const resume = (d) => `<!doctype html><html lang="en"><meta charset="utf-8">
<title>${PERSON.name}, ${d.title}</title><style>
@page { size: A4; margin: 11mm 14mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font: 9.7pt/1.36 Calibri, Carlito, Arial, sans-serif; color: #111; }
h1 { font-size: 21pt; line-height: 1.1; text-align: center; }
.contact { text-align: center; margin-top: 3pt; font-size: 9.3pt; white-space: nowrap; }
a { color: #1a30a8; text-decoration: none; }
h2 { font-size: 11.5pt; line-height: 1.2; color: #1a30a8; border-bottom: .8pt solid #1a30a8; padding-bottom: 1.5pt; margin: 8pt 0 4pt; }
h3 { font-size: 10.3pt; } h3 span, h3 small { font-weight: 400; } h3 small { font-size: 9.5pt; }
.row { display: flex; justify-content: space-between; gap: 12pt; } .row > :last-child:not(:first-child) { flex: none; }
.sub { font-style: italic; }
article + article { margin-top: 4.5pt; } article { break-inside: avoid; }
ul { padding-left: 12pt; }
</style>
<h1>${PERSON.name}</h1>
<p class="contact">${[
  PHONE, link([PERSON.email, `mailto:${PERSON.email}`]), link(["github.com/Tanmaya113", PERSON.github]),
  link(["linkedin.com/in/tanmayaraghuwanshi", PERSON.linkedin]), link(["Portfolio", SITE]),
].join(" | ")}</p>
${section("Professional Summary", `<p>${esc(d.summary)}</p>`)}
${section("Technical Skills", d.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join(""))}
${section("Experience", d.experience.map(entry).join(""))}
${section("Projects", d.projects.map(entry).join(""))}
${section("Education", entry(EDUCATION))}
${section("Achievements", `<ul>${ACHIEVEMENTS.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`)}
</html>`;

const root = fileURLToPath(new URL("..", import.meta.url));
const font = readFileSync(join(root, "node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2")).toString("base64");
const preview = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: SG; src: url(data:font/woff2;base64,${font}); font-weight: 400 900; }
* { margin: 0; } body { width: 1200px; height: 630px; box-sizing: border-box; padding: 64px 72px; background: #2340d9; color: #fff; font-family: SG; }
/* Headless Chrome cuts off the last ~95px of the window, so the words stay above that. */
h1 { font-size: 40px; font-weight: 650; margin-bottom: 62px; } p { font-size: 92px; line-height: 1.2; font-weight: 750; letter-spacing: -.03em; }
mark { background: linear-gradient(#aeeec5, #aeeec5) 0 62% / 100% 74% no-repeat; color: #131a33; padding: 0 .1em; white-space: nowrap; }
</style><h1>${PERSON.name}</h1><p>I build software that <mark>checks facts</mark> and <mark>picks films</mark>.</p>`;

const browser = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browser) throw new Error("Chrome or Edge not found. Set CHROME to its path.");

const tmp = mkdtempSync(join(tmpdir(), "resumes-"));
function print(name, html, args) {
  const page = join(tmp, `${name}.html`);
  writeFileSync(page, html);
  execFileSync(browser, ["--headless=new", "--disable-gpu", `--user-data-dir=${join(tmp, "profile")}`, ...args, pathToFileURL(page).href], { stdio: "ignore", timeout: 60_000 });
}
try {
  DOCS.forEach((d, i) => {
    print(`resume${i}`, resume(d), ["--no-pdf-header-footer", `--print-to-pdf=${join(root, "public", d.file)}`]);
    console.log(`public${d.file}`);
  });
  print("og", preview, ["--window-size=1200,630", "--hide-scrollbars", `--screenshot=${join(root, "public/og.png")}`]);
  console.log("public/og.png");
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
