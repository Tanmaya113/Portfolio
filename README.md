# Portfolio

My portfolio: https://tanmaya-portfolio-website.netlify.app/

It is my room at 2 am, in 3D. Scrolling walks the camera to each project, and by the end the sun is up. The monitor runs [Evident](https://github.com/Tanmaya113/Evident), the TV plays [MovieSphere](https://github.com/Tanmaya113/MovieSphere), the other projects are toys on the shelf and my skills are the books.

The text is ordinary HTML, so it works without 3D or JavaScript. The room loads after it, is drawn from simple shapes in code, and only redraws when something moves.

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
| The room | `src/room/scene.js` (objects, light, camera stops), `src/room/paint.js` (screens, notes, spines) | `npm run build`, `npm run poster`, `npm run build` |
| Page look | `src/index.css` | `npm run build` |
| Title, description, structured data | `index.html` | `npm run build` |

`npm run resumes` prints the PDFs with Chrome or Edge. `npm run poster` photographs the room for the loading picture and the link preview, and also needs ffmpeg. Set `CHROME` to the browser's path if it isn't found.

If the site moves to another address, change it in `src/data.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Built with React, three.js and Vite, hosted on Netlify.
