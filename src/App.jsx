import Statement from "./components/Statement.jsx";
import Terminal from "./components/Terminal.jsx";
import picks from "./assets/moviesphere-picks.webp";
import { EDUCATION, EVIDENT, EXPERIENCE, LINKS, MORE, MOVIESPHERE, PERSON, RESUMES, SKILLS } from "./data.js";

// Links to other sites and to PDFs open in a new tab.
function Out({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

function Stack({ items }) {
  return <p className="stack"><span className="sr">Built with </span>{items.join(", ")}</p>;
}

function Header() {
  return (
    <header className="top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <a className="name" href="#main">{PERSON.name}</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Evident() {
  return (
    <article className="evident" aria-labelledby="evident">
      <div className="wrap">
        <div className="lead">
          <h3 id="evident">Evident</h3>
          <p>
            Finds the factual claims in debates, podcasts, videos and text, then checks each one against
            real sources. It can listen through your microphone and check claims as they are made.
          </p>
          <Stack items={EVIDENT.stack} />
          <p className="links"><Out href={LINKS.evident}>Evident code on GitHub</Out></p>
        </div>
        <ol className="steps">
          {EVIDENT.steps.map(([title, text]) => (
            <li key={title}><h4>{title}</h4><p>{text}</p></li>
          ))}
        </ol>
        <div className="verdicts">
          <p>Every claim ends with one of six verdicts:</p>
          <ul>
            {EVIDENT.verdicts.map(([label, tone]) => <li key={label}><mark data-tone={tone}>{label}</mark></li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function MovieSphere() {
  const max = MOVIESPHERE.recall[0][1];
  return (
    <article className="movie wrap" aria-labelledby="moviesphere">
      <Out className="shot" href={LINKS.moviesphere}>
        <img
          src={picks} width="1264" height="800" loading="lazy" decoding="async"
          alt="MovieSphere’s “Picked for you” row. Each film says which earlier rating led to it."
        />
      </Out>
      <div className="lead">
        <h3 id="moviesphere">MovieSphere</h3>
        <p>
          Browse films and shows, keep a watchlist, and get picks that say why they were chosen. I trained
          the recommender on MovieLens ratings and mixed in searches for the languages and genres you like.
        </p>
        <Stack items={MOVIESPHERE.stack} />
        <p className="links">
          <Out href={LINKS.moviesphere}>Open MovieSphere</Out>
          <Out href={LINKS.moviesphereCode}>MovieSphere code on GitHub</Out>
        </p>
      </div>
      <figure className="bars">
        <figcaption>How many of a person’s later favourites show up in ten suggestions</figcaption>
        <dl>
          {MOVIESPHERE.recall.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><i style={{ width: `${(value / max) * 100}%` }} /><b>{Math.round(value * 100)}%</b></dd>
            </div>
          ))}
        </dl>
        <p>Measured for the trained model alone, on 25 held-out users. A small test, so read it as a direction.</p>
      </figure>
    </article>
  );
}

function More() {
  return (
    <div className="more wrap">
      <h3>More projects</h3>
      <ul>
        {MORE.map((p) => (
          <li key={p.name}>
            <Out href={p.href}>{p.name}</Out>
            <p>{p.text}</p>
            <p className="stack">{p.stack}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="wrap split">
      <h2>Experience</h2>
      <div>
        {EXPERIENCE.map((job) => (
          <article key={job.org} className="job">
            <h3>{job.org}</h3>
            <p className="meta"><span>{job.role}</span> <time>{job.dates}</time></p>
            <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="study">
      <div className="wrap split">
        <h2>Education</h2>
        <div>
          <h3>{EDUCATION.school}</h3>
          <p className="meta"><span>{EDUCATION.degree}</span> <time>{EDUCATION.dates}</time></p>
          <dl className="facts">
            {EDUCATION.facts.map(([n, label]) => <div key={n}><dt>{n}</dt><dd>{label}</dd></div>)}
          </dl>
          <p>{EDUCATION.courses}</p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap split">
      <h2>Skills</h2>
      <dl className="skills">
        {SKILLS.map(([group, list]) => <div key={group}><dt>{group}</dt><dd>{list}</dd></div>)}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s build something</h2>
        <p>I’m open to internships, collaborations and interesting problems in web and machine learning.</p>
        <a className="mail" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        <ul>
          <li><Out href={PERSON.linkedin}>LinkedIn</Out></li>
          <li><Out href={PERSON.github}>GitHub</Out></li>
          <li><Out href={PERSON.instagram}>Instagram</Out></li>
          <li><Out href={RESUMES.sde}>Software résumé (PDF)</Out></li>
          <li><Out href={RESUMES.ml}>AI / ML résumé (PDF)</Out></li>
        </ul>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Statement />
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="sr">Work</h2>
          <Evident />
          <MovieSphere />
          <More />
        </section>
        <Experience />
        <Education />
        <Skills />
        <Terminal />
        <Contact />
      </main>
    </>
  );
}
