import Demo from "./components/Demo.jsx";
import Room from "./components/Room.jsx";
import Terminal from "./components/Terminal.jsx";
import { EDUCATION, EVIDENT, EXPERIENCE, LINKS, MORE, MOVIESPHERE, PERSON, RESUMES, SKILLS } from "./data.js";
import { tell } from "./room/bus.js";

// Links to other sites and to PDFs open in a new tab.
function Out({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

/** One stop of the camera. `id` is also the name of the view in room/scene.js. */
function Stop({ id, side = "left", className = "", children }) {
  return (
    <section id={id} data-view={id} data-side={side} className={`stop ${className}`}>
      <div className="panel">{children}</div>
    </section>
  );
}

const lift = (i) => tell("toy", i);

export default function App() {
  const best = MOVIESPHERE.recall[0][1];
  return (
    <>
      <a className="skip" href="#evident">Skip to my work</a>
      <header className="top">
        <p className="who"><a className="name" href="#hero">{PERSON.name}</a> <span id="time" aria-hidden="true">2:00 am</span></p>
        <nav aria-label="Main">
          <a href="#evident">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <Out className="cv" href={RESUMES.sde}>Résumé</Out>
        </nav>
      </header>
      <Room />
      <main>
        <Stop id="hero">
          <h1>{PERSON.name}</h1>
          <p className="intro">I build web apps and machine learning, usually late at night. Come in and look around.</p>
          <p className="actions">
            <Out className="btn solid" href={RESUMES.sde}>Software résumé</Out>
            <Out className="btn" href={RESUMES.ml}>AI / ML résumé</Out>
          </p>
          <p className="hint">Scroll to walk through the room<span className="wide">, or click anything in it</span>.</p>
        </Stop>

        <Stop id="evident" side="right">
          <h2>Evident</h2>
          <p>
            Finds the factual claims in debates, podcasts, videos and text, then checks each one against
            Wikipedia. It can also listen through your microphone and check claims as they are made.
          </p>
          <Demo />
          <p className="stack">{EVIDENT.stack.join(", ")}</p>
          <p className="links"><Out href={LINKS.evident}>Evident code on GitHub</Out></p>
        </Stop>

        <Stop id="moviesphere">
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
        </Stop>

        <Stop id="more" side="right">
          <h2>More projects</h2>
          <ul className="list">
            {MORE.map((p, i) => (
              <li key={p.name} onPointerEnter={() => lift(i)} onPointerLeave={() => lift(-1)} onFocus={() => lift(i)} onBlur={() => lift(-1)}>
                <Out href={p.href}>{p.name}</Out>
                <p>{p.text}</p>
                <p className="stack">{p.stack}</p>
              </li>
            ))}
          </ul>
        </Stop>

        <Stop id="experience">
          <h2>Experience</h2>
          {EXPERIENCE.map((job) => (
            <article key={job.org} className="job">
              <h3>{job.org}</h3>
              <p className="stack">{job.role}<br />{job.dates}</p>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </Stop>

        <Stop id="education" side="right">
          <h2>Education</h2>
          <h3>{EDUCATION.school}</h3>
          <p className="stack">{EDUCATION.degree}<br />{EDUCATION.dates}</p>
          <dl className="facts">
            {EDUCATION.facts.map(([n, label]) => <div key={n}><dt>{n}</dt><dd>{label}</dd></div>)}
          </dl>
          <p>{EDUCATION.courses}</p>
        </Stop>

        <Stop id="skills" side="right">
          <h2>Skills</h2>
          <dl className="skills">
            {SKILLS.map(([group, list]) => <div key={group}><dt>{group}</dt><dd>{list}</dd></div>)}
          </dl>
        </Stop>

        <Stop id="terminal"><Terminal /></Stop>

        <Stop id="contact" side="right" className="dawn">
          <h2>It’s morning. Let’s build something.</h2>
          <p>I’m open to internships, collaborations and interesting problems in web and machine learning.</p>
          <a className="mail" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          <ul className="links">
            <li><Out href={PERSON.linkedin}>LinkedIn</Out></li>
            <li><Out href={PERSON.github}>GitHub</Out></li>
            <li><Out href={PERSON.instagram}>Instagram</Out></li>
            <li><Out href={RESUMES.sde}>Software résumé</Out></li>
            <li><Out href={RESUMES.ml}>AI / ML résumé</Out></li>
          </ul>
        </Stop>
      </main>
    </>
  );
}
