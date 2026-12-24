import Demo from "./components/Demo.jsx";
import Orbit from "./components/Orbit.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Terminal from "./components/Terminal.jsx";
import { EDUCATION, EXPERIENCE, LINKS, MOVIESPHERE, PERSON, RESUMES } from "./data.js";
import picks from "./assets/moviesphere-picks.webp";

// Links to other sites and to PDFs open in a new tab.
function Out({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

export default function App() {
  const best = MOVIESPHERE.recall[0][1];
  const [grade, ...facts] = EDUCATION.facts;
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
        <section id="hero">
          <Orbit />
          <h1>{PERSON.name.split(" ").flatMap((word, i) => [i > 0 && " ", <span key={word} className="mask"><span>{word}</span></span>])}</h1>
          <div className="intro">
            <p className="role">{PERSON.role}</p>
            <p>B.Tech student at Manipal University Jaipur, open to internships.</p>
            <p className="actions">
              <a className="btn solid" href={`mailto:${PERSON.email}`}>Email me</a>
              <Out className="btn" href={RESUMES.sde}>Software résumé</Out>
              <Out className="btn" href={RESUMES.ml}>AI / ML résumé</Out>
            </p>
          </div>
        </section>

        <Demo />

        <section id="moviesphere">
          <h2>MovieSphere picks films and tells you why.</h2>
          <img className="screen-shot" src={picks} width="1264" height="800" loading="lazy" decoding="async" alt="MovieSphere’s “Picked for you” row, with the reason under each film." />
          <div className="below">
            <div className="words">
              <p>
                Browse films and shows, keep a watchlist, and get picks with a reason under each one. I trained
                the recommender on MovieLens ratings, and it covers 2,803 films.
              </p>
              <p className="stack">{MOVIESPHERE.stack.join(", ")}</p>
              <p className="links">
                <Out href={LINKS.moviesphere}>Open MovieSphere</Out>
                <Out href={LINKS.moviesphereCode}>Code on GitHub</Out>
              </p>
            </div>
            <figure className="bars">
              <figcaption>Later favourites found in ten suggestions</figcaption>
              <dl>
                {MOVIESPHERE.recall.map(([label, value]) => (
                  <div key={label} style={{ "--share": value / best }}>
                    <dt>{label}</dt>
                    <dd>{Math.round(value * 100)}%</dd>
                  </div>
                ))}
              </dl>
              <p>The trained model alone, on 25 held-out users. A small test, so read it as a direction.</p>
            </figure>
          </div>
        </section>

        <section id="more">
          <h2>Five smaller projects</h2>
          <Projects />
        </section>

        <section id="experience">
          <h2>Where I’ve worked</h2>
          {EXPERIENCE.map(({ org, role, dates, points: [first, ...rest] }) => (
            <article key={org}>
              <div>
                <h3>{org}</h3>
                <p>{role}</p>
                <p className="stack">{dates}</p>
              </div>
              <div>
                <p className="big">{first}</p>
                <ul>{rest.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="skills"><Skills /></section>

        <section id="education">
          <div className="grade">
            <p>
              <b className="sr">{grade[0]}</b>
              <b className="mask" aria-hidden="true">{[...grade[0]].map((digit, i) => <span key={i}>{digit}</span>)}</b> {grade[1]}
            </p>
          </div>
          <div className="words">
            <h2>{EDUCATION.school}</h2>
            <p>{EDUCATION.degree}<br />{EDUCATION.dates}</p>
            <dl className="facts">
              {facts.map(([n, label]) => <div key={n}><dt>{n}</dt><dd>{label}</dd></div>)}
            </dl>
            <p className="stack">{EDUCATION.courses}</p>
          </div>
        </section>

        <section id="terminal"><Terminal /></section>

        <section id="contact">
          <h2>Let’s build something.</h2>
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
