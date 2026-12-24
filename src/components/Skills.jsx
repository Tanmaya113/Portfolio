import { useState } from "react";
import { EVIDENT, MORE, MOVIESPHERE, SKILLS } from "../data.js";
import { ICONS, SHORT } from "../icons.js";

const PROJECTS = [["Evident", EVIDENT.stack], ["MovieSphere", MOVIESPHERE.stack], ...MORE.map((p) => [p.name, p.stack])];

/** Every tool as a round badge. Choosing a project lights the ones it is built with. */
export default function Skills() {
  const [project, setProject] = useState(null);
  const used = PROJECTS.find(([name]) => name === project)?.[1];

  return (
    <>
      <h2>Skills</h2>
      <p>Pick a project to light up what it is built with.</p>
      <div className="picks">
        {PROJECTS.map(([name]) => (
          <button key={name} type="button" aria-pressed={name === project} onClick={() => setProject(name === project ? null : name)}>{name}</button>
        ))}
      </div>
      <p className="sr" aria-live="polite">{used && `${project} uses ${used.join(", ")}.`}</p>
      <ul className="badges" data-filter={used ? "" : undefined}>
        {SKILLS.flatMap(([, list]) => list).map((name) => (
          <li key={name} data-lit={used?.includes(name) || undefined}>
            <span aria-hidden="true">{ICONS[name] ? <svg viewBox="0 0 24 24"><path d={ICONS[name]} /></svg> : SHORT[name]}</span>
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
