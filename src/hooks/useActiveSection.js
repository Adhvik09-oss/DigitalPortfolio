import { useEffect, useState } from "react";
import { nav } from "../data";

export default function useActiveSection() {
  const [active, setActive] = useState(nav[0]?.id ?? "hero");

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}
