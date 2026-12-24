import Demo from "./components/Demo.jsx";
import Porthole from "./components/Porthole.jsx";
import Shelf from "./components/Shelf.jsx";
import Skills from "./components/Skills.jsx";
import Terminal from "./components/Terminal.jsx";
import Typed from "./components/Typed.jsx";
import { EDUCATION, EVIDENT, EXPERIENCE, LINKS, MOVIESPHERE, PERSON, RESUMES } from "./data.js";
import room from "./assets/photos/room-night.webp";
import tv from "./assets/photos/moviesphere.webp";
import trophies from "./assets/photos/shelf.webp";
import sunrise from "./assets/photos/window-dawn.webp";

const LINES = ["I build web apps.", "I train models.", "I check facts with Evident.", "I pick films with MovieSphere.", "I build web apps and machine learning."];

// Links to other sites and to PDFs open in a new tab.
function Out({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

export default function App() {
  const best = MOVIESPHERE.recall[0][1];
  return (
    <>
      <a className="skip" href="#evident">Skip to my work</a>
      <header className="top">
        <a className="name" href="#hero">{PERSON.name}</a>
        <nav aria-label="Main">
          <a href="#evident">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <Out className="cv" href={RESUMES.sde}>Résumé</Out>
      </header>
      <main>
        <section id="hero" className="centre">
          <Porthole src={room} hour={2} eager alt="My desk at night, drawn in 3D: a lamp, a monitor running Evident, a laptop, and a window over the city." />
          <h1>{PERSON.name}</h1>
          <Typed lines={LINES} />
          <p className="actions">
            <Out className="btn solid" href={RESUMES.sde}>Software résumé</Out>
            <Out className="btn" href={RESUMES.ml}>AI / ML résumé</Out>
          </p>
        </section>

        <section id="evident" className="split">
          <Demo>
            <h2>Evident</h2>
            <p>
              Finds the factual claims in debates, podcasts, videos and text, then checks each one against
              Wikipedia. It can also listen through your microphone and check claims as they are made.
            </p>
            <p className="stack">{EVIDENT.stack.join(", ")}</p>
            <p className="links"><Out href={LINKS.evident}>Evident code on GitHub</Out></p>
          </Demo>
        </section>

        <section id="moviesphere" className="split flip">
          <div className="photo">
            <img src={tv} width="1200" height="880" loading="lazy" decoding="async" alt="A TV showing MovieSphere’s “Picked for you” row, with the reason under each film." />
          </div>
          <div className="words">
            <h2>MovieSphere</h2>
            <p>
              Browse films and shows, keep a watchlist, and get picks that say why they were chosen. I trained
              the recommender on MovieLens ratings, and it covers 2,803 films.
            </p>
            <figure className="bars">
              <figcaption>Later favourites found in ten suggestions</figcaption>
              <dl>
                {MOVIESPHERE.recall.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd><i style={{ width: `${(value / best) * 100}%` }} /><b>{Math.round(value * 100)}%</b></dd>
                  </div>
                ))}
              </dl>
              <p>The trained model alone, on 25 held-out users. A small test, so read it as a direction.</p>
            </figure>
            <p className="stack">{MOVIESPHERE.stack.join(", ")}</p>
            <p className="links">
              <Out href={LINKS.moviesphere}>Open MovieSphere</Out>
              <Out href={LINKS.moviesphereCode}>Code on GitHub</Out>
            </p>
          </div>
        </section>

        <section id="more"><Shelf /></section>

        <section id="experience">
          <h2>Experience</h2>
          <div className="notes">
            {EXPERIENCE.map((job) => (
              <article key={job.org}>
                <h3>{job.org}</h3>
                <p><b>{job.role}</b><br />{job.dates}</p>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="centre"><Skills /></section>

        <section id="education" className="split">
          <div className="photo">
            <img src={trophies} width="1000" height="740" loading="lazy" decoding="async" alt="A shelf with a graduation cap, a trophy, and a toy for each of my smaller projects." />
          </div>
          <div className="words">
            <h2>Education</h2>
            <div>
              <h3>{EDUCATION.school}</h3>
              <p className="stack">{EDUCATION.degree}<br />{EDUCATION.dates}</p>
            </div>
            <dl className="facts">
              {EDUCATION.facts.map(([n, label]) => <div key={n}><dt>{n}</dt><dd>{label}</dd></div>)}
            </dl>
            <p>{EDUCATION.courses}</p>
          </div>
        </section>

        <section id="terminal" className="centre"><Terminal /></section>

        <section id="contact" className="centre">
          <Porthole src={sunrise} hour={6} alt="The same window at sunrise." />
          <h2>It’s morning. Let’s build something.</h2>
          <p>I’m open to internships, collaborations and interesting problems in web and machine learning.</p>
          <a className="mail" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <p className="links">
            <Out href={PERSON.linkedin}>LinkedIn</Out>
            <Out href={PERSON.github}>GitHub</Out>
            <Out href={PERSON.instagram}>Instagram</Out>
            <Out href={RESUMES.sde}>Software résumé</Out>
            <Out href={RESUMES.ml}>AI / ML résumé</Out>
          </p>
        </section>
      </main>
    </>
  );
}
