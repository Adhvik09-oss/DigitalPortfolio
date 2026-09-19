import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { profile } from "../data";

function useTypewriter(text, speed = 90) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(text);
      setDone(true);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return [typed, done];
}

export default function Hero() {
  const [typed, done] = useTypewriter(profile.name);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden grain"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="relative mb-8">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border border-border bg-surface overflow-hidden">
            <img
              src={profile.headshot}
              alt={profile.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <span className="absolute inset-0 rounded-full border border-accent/40 scale-110 pointer-events-none" />
        </div>

        <p className="font-mono text-xs tracking-[0.22em] uppercase text-accent mb-4">
          Digital Portfolio — PCIS
        </p>

        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-4" aria-label={profile.name}>
          <span>{typed}</span>
          <span className={`caret ${done ? "caret--idle" : ""}`} aria-hidden="true" />
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-xl mb-8">{profile.tagline}</p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-sm text-dim">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
            <Mail size={15} /> {profile.email}
          </a>
          <span className="flex items-center gap-2">
            <Phone size={15} /> {profile.phone}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={15} /> {profile.location}
          </span>
        </div>
      </motion.div>

      <motion.button
        onClick={() => document.getElementById("pcis")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 text-dim hover:text-accent transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={22} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
