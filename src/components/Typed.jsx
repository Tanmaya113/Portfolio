import { useEffect, useState } from "react";

/** Types the lines one after another, then stops on the last. Screen readers and still pages get the last line. */
export default function Typed({ lines }) {
  const last = lines.at(-1);
  const [text, setText] = useState(last);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let line = 0, at = 0, back = false, timer;
    const step = () => {
      const full = lines[line];
      at += back ? -1 : 1;
      setText(full.slice(0, at));
      let wait = back ? 24 : 55;
      if (!back && at === full.length) {
        if (line === lines.length - 1) return;
        back = true;
        wait = 1500;
      } else if (back && at === 0) {
        back = false;
        line += 1;
        wait = 250;
      }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, [lines]);

  return (
    <p className="typed">
      <span className="sr">{last}</span>
      <span aria-hidden="true">{text}<i /></span>
    </p>
  );
}
