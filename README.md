# Portfolio

My portfolio: https://tanmaya-portfolio-website.netlify.app/

The page opens with a statement about me in which every claim is marked. Pick one to see its verdict and the source, the same way [Evident](https://github.com/Tanmaya113/Evident) treats a speech.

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
| Résumés (PDF) and link preview image | `scripts/resumes.mjs` | `npm run resumes` |
| Look | `src/index.css` | `npm run build` |
| Title, description, structured data | `index.html` | `npm run build` |

`npm run resumes` prints the PDFs with Chrome or Edge. Set `CHROME` to the browser's path if it isn't found.

If the site moves to another address, change it in `src/data.js`, `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Built with React and Vite, hosted on Netlify.
