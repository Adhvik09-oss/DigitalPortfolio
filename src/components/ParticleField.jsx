import { useEffect, useRef } from "react";
import { getShapePoints } from "../lib/particleShapes";

// section id -> particle silhouette shown while that section is in view
const SHAPE_MAP = {
  hero: "person",
  pcis: "cap",
  quote: "sphere",
  career: "briefcase",
  mission: "sphere",
  resume: "document",
  contact: "sphere",
};

export default function ParticleField({ activeSection }) {
  const canvasRef = useRef(null);
  const shapeRef = useRef(SHAPE_MAP[activeSection] || "person");

  useEffect(() => {
    shapeRef.current = SHAPE_MAP[activeSection] || "person";
  }, [activeSection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 760 ? 900 : 2000;

    let width, height, dpr;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = window.innerWidth * dpr;
      height = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
    };
    resize();
    window.addEventListener("resize", resize);

    const cache = {};
    const getPoints = (shape) => cache[shape] || (cache[shape] = getShapePoints(shape, count));

    const initial = getPoints(shapeRef.current);
    const particles = initial.map(([x, y, z]) => ({
      x, y, z, tx: x, ty: y, tz: z, rand: Math.random(),
    }));

    let currentShape = null;
    const applyTargets = (shape) => {
      const pts = getPoints(shape);
      for (let i = 0; i < count; i++) {
        particles[i].tx = pts[i][0];
        particles[i].ty = pts[i][1];
        particles[i].tz = pts[i][2];
      }
    };

    let mouseX = 0, mouseY = 0, smoothX = 0, smoothY = 0;
    const onMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMouseMove);

    let angle = 0;
    let raf;
    const tick = () => {
      if (shapeRef.current !== currentShape) {
        currentShape = shapeRef.current;
        applyTargets(currentShape);
      }

      ctx.clearRect(0, 0, width, height);
      if (!reduced) angle += 0.0016;
      smoothX += (mouseX - smoothX) * 0.045;
      smoothY += (mouseY - smoothY) * 0.045;

      const yaw = angle + smoothX * 0.55;
      const pitch = -0.32 + smoothY * 0.3;
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch), sinX = Math.sin(pitch);

      const isMobile = window.innerWidth < 760;
      const centerX = width * (window.innerWidth >= 1000 ? 0.72 : isMobile ? 0.78 : 0.5);
      const centerY = height * (isMobile ? 0.16 : 0.46);
      const scale = Math.min(width, height) * (isMobile ? 0.16 : 0.27);

      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.x += (p.tx - p.x) * 0.055;
        p.y += (p.ty - p.y) * 0.055;
        p.z += (p.tz - p.z) * 0.055;

        const rx = p.x * cosY - p.z * sinY;
        const rz = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz * sinX;
        const rz2 = p.y * sinX + rz * cosX;

        const perspective = 2.6 / (2.6 + rz2);
        const screenX = centerX + rx * scale * perspective;
        const screenY = centerY - ry * scale * perspective;

        const depth = Math.max(0, Math.min(1, (rz2 + 1.2) / 2.4));
        const alpha = depth * 0.82 + 0.06;
        const radius = Math.max(0.35, (p.rand * 1.15 + 0.42) * perspective * dpr * 0.8);

        ctx.fillStyle = `rgba(${Math.round(158 + depth * 97)}, ${Math.round(101 + depth * 26)}, ${Math.round(222 - depth * 14)}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
