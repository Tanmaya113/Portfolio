# Portfolio

My portfolio: https://tanmaya-portfolio-website.netlify.app/

A dark page with one screen per section. The text is ordinary HTML, so it can be read without JavaScript.

## Run it

Needs Node.js 22.

```bash
npm install
npm run dev       # work on it
npm run build     # build to dist/, with the page written into the HTML
npm run preview   # look at the build
npm run lint
```

## Change it

| To change | Edit | Then run |
|---|---|---|
| Text, projects, jobs, skills, links | `src/data.js` | `npm run build` |
| Résumés (PDF) | `scripts/resumes.mjs` | `npm run resumes` |
| My photo | `src/assets/me.webp` (square, 840 px) | `npm run preview-image`, `npm run build` |
| Photos of the smaller projects | `src/assets/projects/` (named by `photo` in `src/data.js`) | `npm run build` |
| Page look | `src/index.css` | `npm run build` |
| Title, description, structured data | `index.html` | `npm run build` |

`npm run resumes` prints the PDFs with Chrome or Edge. `npm run preview-image` makes the picture for shared links with Chrome and ffmpeg. Set `CHROME` to the browser's path if it isn't found.

If the site moves to another address, change it in `src/data.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Built with React and Vite, hosted on Netlify.

Photos of the smaller projects are from Unsplash (free licence), turned cool grey to suit the page, photo ids: freight `ErPZauBk3h8`, cricauction `xk1wWf6YPmY`, moviemind `5r-ffTZXmes`, auralysis `GiwH8SU1S7c`, netsnoop `PSpf_XgOM5w`.
