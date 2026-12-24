import { useEffect, useRef, useState } from "react";
import { LINKS, PERSON, SKILLS } from "../data.js";
import { tell } from "../room/bus.js";

const SECTIONS = { work: "evident", projects: "more", experience: "experience", education: "education", skills: "skills", contact: "contact" };
const HELP = [
  "whoami       who I am",
  "projects     what I've built",
  "experience   where I've worked",
  "skills       what I use",
  "socials      where to find me",
  "contact      get in touch",
  "clear        start over",
];

function go(id) {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
}

function run(raw) {
  const cmd = raw.trim().toLowerCase().replace(/^ls (?=\w)/, "").replace(/\/$/, "");
  if (!cmd) return [];
  if (cmd === "help") return HELP;
  if (cmd === "whoami" || cmd === "about") return ["tanmaya_raghuwanshi", "B.Tech IT '27, Manipal University Jaipur. Machine learning."];
  if (cmd === "ls") return ["projects/  experience  education  skills  contact"];
  if (cmd === "socials") return [PERSON.github, PERSON.linkedin, PERSON.instagram, PERSON.email];
  if (cmd === "skills") return SKILLS.map(([group, list]) => `${group}: ${list}`);
  if (cmd === "projects") return [`Evident      ${LINKS.evident}`, `MovieSphere  ${LINKS.moviesphere}`, "Type 'work' to see them."];
  if (cmd === "sudo hire tanmaya") {
    go("contact");
    return ["[sudo] password for recruiter: ********", "Permission granted."];
  }
  if (SECTIONS[cmd]) {
    go(SECTIONS[cmd]);
    return [`Opening ${cmd}.`];
  }
  return [`Command not found: ${raw.trim()}`, "Type 'help' for the list."];
}

export default function Terminal() {
  const [log, setLog] = useState([{ cmd: "help", out: HELP }]);
  const [input, setInput] = useState("");
  const [past, setPast] = useState({ list: [], at: 0 });
  const screen = useRef(null);

  useEffect(() => {
    screen.current.scrollTop = screen.current.scrollHeight;
    tell("term", log.flatMap((entry) => [`$ ${entry.cmd}`, ...entry.out]));
  }, [log]);

  function submit(e) {
    e.preventDefault();
    const out = run(input);
    setLog(input.trim().toLowerCase() === "clear" ? [] : [...log, { cmd: input, out }]);
    if (input.trim()) setPast({ list: [...past.list, input], at: past.list.length + 1 });
    setInput("");
  }

  // Up and down walk through earlier commands, as in a real shell.
  function recall(e) {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const at = Math.min(Math.max(past.at + step, 0), past.list.length);
    setPast({ ...past, at });
    setInput(past.list[at] ?? "");
  }

  return (
    <>
      <h2 id="term-title">Rather type?</h2>
      <p>This is wired to the laptop on the desk.</p>
      <div className="term">
        <div className="screen" ref={screen} role="log" aria-label="Terminal output" tabIndex={0}>
          {log.map((entry, i) => (
            <div key={i}>
              <p><b>guest@portfolio</b> ~ {entry.cmd}</p>
              {entry.out.length > 0 && <pre>{entry.out.join("\n")}</pre>}
            </div>
          ))}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="cmd">guest@portfolio</label>
          <input
            id="cmd" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={recall}
            placeholder="sudo hire tanmaya" autoComplete="off" autoCapitalize="none" spellCheck="false" enterKeyHint="go"
          />
          <button type="submit">Run</button>
        </form>
      </div>
    </>
  );
}
