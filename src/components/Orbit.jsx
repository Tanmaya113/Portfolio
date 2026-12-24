import { siDocker, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPython, siPytorch, siReact, siTypescript } from "simple-icons";

const TOOLS = [siPython, siReact, siPytorch, siNextdotjs, siTypescript, siNodedotjs, siPostgresql, siDocker, siMongodb];

/** The neon ring with my main tools around it. Scrolling turns the ring; the logos stay upright. The Skills section lists them as text. */
export default function Orbit() {
  return (
    <div className="halo" aria-hidden="true">
      <i /><i /><i className="ring" />
      <ul className="orbit">
        {TOOLS.map((icon, i) => {
          const angle = (i / TOOLS.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <li key={icon.slug} style={{ left: `${(50 + 53.3 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 53.3 * Math.sin(angle)).toFixed(2)}%` }}>
              <span><svg viewBox="0 0 24 24"><path d={icon.path} /></svg></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
