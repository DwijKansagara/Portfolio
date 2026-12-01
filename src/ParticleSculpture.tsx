import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Full-bleed Canvas 2D 3D toroidal point-cloud sculpture.
 * Anchored cleanly in the right desktop quadrant (~66% X) with smooth
 * depth-of-field bokeh contrast, soft radial top fade below the navbar,
 * and subtle luminous specular response near the pointer.
 */
export default function ParticleSculpture({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const ctx = element.getContext("2d");
    if (!ctx) return;

    let width = 1;
    let height = 1;
    let frame = 0;
    let t = phase.current;
    let visible = true;
    let last = 0;
    let px = 0;
    let py = 0;
    let mx = 0;
    let my = 0;
    let cursorScreenX = -9999;
    let cursorScreenY = -9999;

    const points: { x: number; y: number; z: number; crest: number }[] = [];
    for (let i = 0; i < 124; i++) {
      const u = (i / 124) * Math.PI * 2;
      for (let j = 0; j < 34; j++) {
        const v = (j / 34) * Math.PI * 2;
        const twist = v + u * 1.5;
        const r = 1.04 + 0.35 * Math.cos(twist);
        points.push({
          x: r * Math.cos(u),
          y: r * Math.sin(u),
          z: 0.35 * Math.sin(twist),
          crest: (Math.sin(u * 2 + v) + 1) / 2,
        });
      }
    }

    function draw(timestamp: number) {
      if (!ctx || !element) return;
      if (visible && !document.hidden && timestamp - last > 30) {
        const dt = Math.min(timestamp - last, 60);
        last = timestamp;
        if (!paused && !reduced) {
          t += dt * 0.00015;
          phase.current = t;
        }
        mx += (px - mx) * 0.06;
        my += (py - my) * 0.06;
        ctx.clearRect(0, 0, width, height);

        // Anchor safely right of the typography column and comfortably below the navbar
        const focalX = width >= 900 ? width * 0.67 : width * 0.54;
        const focalY = width >= 900 ? height * 0.54 : height * 0.64;
        const size = Math.min(width * 0.31, height * 0.34);

        const a = -0.5 + (reduced ? 0 : my * 0.24);
        const b = 0.56 + t + (reduced ? 0 : mx * 0.24);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const cb = Math.cos(b);
        const sb = Math.sin(b);

        const projected = points
          .map((p) => {
            const x = p.x * cb + p.z * sb;
            const z = -p.x * sb + p.z * cb;
            return {
              x,
              y: p.y * ca - z * sa,
              z: p.y * sa + z * ca,
              crest: p.crest,
            };
          })
          .sort((p1, p2) => p1.z - p2.z);

        for (const p of projected) {
          const perspective = 4 / (4 - p.z);
          const depth = Math.max(0, Math.min(1, (p.z + 1.4) / 2.8));
          const x = focalX + p.x * size * perspective;
          const y = focalY + p.y * size * perspective;

          // Proximity specular sheen near active desktop cursor
          const cursorDist = Math.hypot(x - cursorScreenX, y - cursorScreenY);
          const cursorGlow = Math.max(0, 1 - cursorDist / 190);

          // Depth-of-field sizing and opacity falloff toward background and top navbar zone
          const topFade = Math.min(1, Math.max(0, (y - 54) / 140));
          const baseRadius = (0.4 + Math.pow(depth, 1.35) * 1.45) * perspective;
          const radius = baseRadius + cursorGlow * 0.65;

          if (p.crest > 0.88 && depth > 0.64) {
            const alpha = (0.18 + depth * 0.44 + cursorGlow * 0.22) * topFade;
            ctx.fillStyle = `rgba(255, 45, 85, ${alpha.toFixed(3)})`;
          } else if (depth > 0.68) {
            const alpha = (0.28 + (depth - 0.68) * 1.4 + cursorGlow * 0.25) * topFade;
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.86, alpha).toFixed(3)})`;
          } else {
            const shade = Math.round(92 + depth * 115);
            const alpha = (0.04 + Math.pow(depth, 1.6) * 0.26 + cursorGlow * 0.14) * topFade;
            ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade + 8}, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!paused && !reduced) frame = requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = width * dpr;
      element.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (paused || reduced) {
        last = 0;
        draw(performance.now());
      }
    });
    resize.observe(element);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && (paused || reduced)) {
        last = 0;
        draw(performance.now());
      }
    });
    intersection.observe(element);

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      cursorScreenX = event.clientX - rect.left;
      cursorScreenY = event.clientY - rect.top;
      px = cursorScreenX / rect.width - 0.5;
      py = cursorScreenY / rect.height - 0.5;
    };
    const leave = () => {
      cursorScreenX = -9999;
      cursorScreenY = -9999;
      px = 0;
      py = 0;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    draw(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [paused, reduced]);

  return (
    <canvas
      ref={canvas}
      className="hero-shader-canvas"
      role="img"
      aria-label="Full-viewport 3D toroidal particle sculpture rendered in obsidian depth with selective crimson crest highlights"
    />
  );
}
