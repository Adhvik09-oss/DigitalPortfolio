import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data";
import useActiveSection from "../hooks/useActiveSection";

export default function Nav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-bg/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => go("hero")}
          className="font-mono text-sm tracking-widest uppercase text-text hover:text-accent transition-colors"
        >
          {profile.name.split(" ")[0] || "Portfolio"}
          <span className="text-accent">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className={`font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  active === n.id ? "text-accent" : "text-muted hover:text-text"
                }`}
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-text"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-6 bg-bg/95 backdrop-blur-md border-b border-border">
          {nav.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => go(n.id)}
                className={`w-full text-left py-3 font-mono text-sm tracking-wide uppercase ${
                  active === n.id ? "text-accent" : "text-muted"
                }`}
              >
                {n.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
