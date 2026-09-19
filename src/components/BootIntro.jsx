import { useEffect, useState } from "react";
import { profile } from "../data";

const LOG_LINES = [
  "> initializing portfolio…",
  "> loading modules [ pcis · career · resume ]",
  "> compiling profile.jsx",
  "> connecting to network",
  `> identity verified: ${profile.name.toUpperCase()}`,
  "> ready.",
];

function lineClass(line) {
  if (line.includes(profile.name.toUpperCase())) return "intro__line intro__line--id";
  if (line.includes("ready")) return "intro__line intro__line--ok";
  return "intro__line";
}

export default function BootIntro({ onFinish }) {
  const [lines, setLines] = useState([]);
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onFinish();
      return;
    }

    document.body.style.overflow = "hidden";
    const timers = [];
    let i = 0;
    const typeNext = () => {
      const line = LOG_LINES[i];
      if (line !== undefined) setLines((prev) => [...prev, line]);
      i += 1;
      if (i < LOG_LINES.length) timers.push(setTimeout(typeNext, 220 + Math.random() * 160));
    };
    timers.push(setTimeout(typeNext, 200));

    const progress = setInterval(() => {
      setPct((v) => Math.min(100, v + Math.random() * 11 + 3));
    }, 120);

    timers.push(
      setTimeout(() => {
        clearInterval(progress);
        setPct(100);
        setLeaving(true);
        timers.push(setTimeout(onFinish, 650));
      }, 2000)
    );

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(progress);
      document.body.style.overflow = "";
    };
  }, [onFinish]);

  return (
    <div className={`intro ${leaving ? "intro--leave" : ""}`} aria-hidden="true">
      <div className="intro__scan" />
      <div className="intro__inner">
        <div className="intro__log">
          {lines.map((line, i) => (
            <div key={i} className={lineClass(line)}>{line}</div>
          ))}
          <span className="intro__cursor">▋</span>
        </div>
        <div className="intro__bar">
          <div className="intro__fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="intro__pct">{Math.floor(pct)}%</div>
      </div>
    </div>
  );
}
