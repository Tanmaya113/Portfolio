import { useState } from "react";
import { EVIDENT, MORE, MOVIESPHERE, SKILLS } from "../data.js";

const PROJECTS = [["Evident", EVIDENT.stack], ["MovieSphere", MOVIESPHERE.stack], ...MORE.map((p) => [p.name, p.stack])];

/** Every tool, set as text. Choosing a project lights the ones it is built with. */
export default function Skills() {
  const [project, setProject] = useState(null);
  const used = PROJECTS.find(([name]) => name === project)?.[1];

  return (
    <>
      <div className="lead">
        <h2>What I work with</h2>
        <p>Pick a project to see what it is built with.</p>
      </div>
      <div className="picks">
        {PROJECTS.map(([name]) => (
          <button key={name} type="button" aria-pressed={name === project} onClick={() => setProject(name === project ? null : name)}>{name}</button>
        ))}
      </div>
      <p className="sr" aria-live="polite">{used && `${project} uses ${used.join(", ")}.`}</p>
      <dl className="tools" data-filter={used ? "" : undefined}>
        {SKILLS.map(([group, list]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd><ul>{list.map((name) => <li key={name} data-lit={used?.includes(name) || undefined}>{name}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </>
  );
}
