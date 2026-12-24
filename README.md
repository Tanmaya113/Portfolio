# Portfolio

My portfolio: https://tanmaya-portfolio-website.netlify.app/

A dark, one-screen-per-section page that starts at my desk at 2 am and ends at sunrise. The pictures are photographs of a 3D room built from simple shapes in `studio/`. They are taken ahead of time, so visitors load no 3D and scrolling stays smooth.

The text is ordinary HTML, so it can be read without JavaScript.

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
| The 3D room and its photographs | `studio/scene.js` (objects, light, camera), `studio/paint.js` (screens, notes, spines), `studio/studio.js` (list of photos) | `npm run photos`, `npm run build` |
| Skill logos | `src/icons.js` | `npm run build` |
| Page look | `src/index.css` | `npm run build` |
| Title, description, structured data | `index.html` | `npm run build` |

`npm run resumes` prints the PDFs with Chrome or Edge. `npm run photos` takes the pictures and the link preview with Chrome. Set `CHROME` to the browser's path if it isn't found.

If the site moves to another address, change it in `src/data.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Built with React and Vite, with three.js for the photographs, hosted on Netlify.
