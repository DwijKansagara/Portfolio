"use client";

import { useEffect, useRef } from "react";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCloud = (
      cx: number,
      cy: number,
      scale: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const blobs = [
        [0, 0, 68],
        [-58, 14, 52],
        [62, 16, 56],
        [-105, 28, 38],
        [108, 28, 42],
        [24, -18, 54],
      ];

      blobs.forEach(([bx, by, r]) => {
        const g = ctx.createRadialGradient(bx, by - r * 0.25, 4, bx, by, r);
        g.addColorStop(0, `rgba(255, 248, 232, ${alpha})`);
        g.addColorStop(0.55, `rgba(241, 224, 200, ${alpha * 0.72})`);
        g.addColorStop(1, "rgba(210, 218, 228, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };

    const drawMountainLayer = (
      w: number,
      h: number,
      baseY: number,
      amp: number,
      freq: number,
      seed: number,
      topColor: string,
      bottomColor: string
    ) => {
      const g = ctx.createLinearGradient(0, baseY - amp, 0, h);
      g.addColorStop(0, topColor);
      g.addColorStop(1, bottomColor);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w + 24; x += 24) {
        const n =
          Math.sin(x * freq + seed) * amp +
          Math.sin(x * freq * 2.1 + seed * 1.7) * (amp * 0.38) +
          Math.cos(x * freq * 0.55 - seed) * (amp * 0.45);
        ctx.lineTo(x, baseY + n);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    };

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      time += 0.003;

      // Painted atmospheric sky gradient matching kartikeyaa.me
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, "#1d5d9f");
      sky.addColorStop(0.32, "#4f8ec7");
      sky.addColorStop(0.62, "#9ec3dc");
      sky.addColorStop(0.85, "#e7d2b8");
      sky.addColorStop(1, "#c7bfa7");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Soft warm sun glow behind clouds
      const sunGlow = ctx.createRadialGradient(
        w * 0.78,
        h * 0.24,
        10,
        w * 0.78,
        h * 0.24,
        w * 0.42
      );
      sunGlow.addColorStop(0, "rgba(255, 232, 195, 0.52)");
      sunGlow.addColorStop(0.5, "rgba(249, 185, 145, 0.2)");
      sunGlow.addColorStop(1, "rgba(249, 185, 145, 0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, w, h);

      // Drifting painterly cumulus clouds
      const drift1 = Math.sin(time) * 18;
      const drift2 = Math.cos(time * 0.8) * 14;
      drawCloud(w * 0.14 + drift1, h * 0.28, Math.max(0.7, w / 950), 0.78);
      drawCloud(w * 0.84 - drift2, h * 0.2, Math.max(0.85, w / 860), 0.85);
      drawCloud(w * 0.52 + drift2 * 0.6, h * 0.44, Math.max(0.6, w / 1150), 0.48);

      // Distant misty ridge
      drawMountainLayer(
        w,
        h,
        h * 0.63,
        h * 0.06,
        0.0038,
        1.1,
        "#587d99",
        "#38566d"
      );
      // Mid valley ridge
      drawMountainLayer(
        w,
        h,
        h * 0.71,
        h * 0.055,
        0.0048,
        3.4,
        "#3c6161",
        "#253e3d"
      );
      // Lush emerald-olive terraced valley foreground
      drawMountainLayer(
        w,
        h,
        h * 0.8,
        h * 0.045,
        0.006,
        5.2,
        "#2f513b",
        "#152219"
      );
      // Closest dark olive hill framing bottom transition
      drawMountainLayer(
        w,
        h,
        h * 0.9,
        h * 0.035,
        0.0052,
        2.3,
        "#1c2b20",
        "#0f100e"
      );

      // Subtle terraced valley contour highlights
      ctx.save();
      ctx.strokeStyle = "rgba(182, 212, 168, 0.14)";
      ctx.lineWidth = 1.4;
      for (let t = 0; t < 4; t++) {
        const yOff = h * (0.76 + t * 0.035);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 28) {
          const y = yOff + Math.sin(x * 0.006 + t * 1.3) * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Subtle mist band across valley
      const mist = ctx.createLinearGradient(0, h * 0.62, 0, h * 0.88);
      mist.addColorStop(0, "rgba(235, 224, 200, 0)");
      mist.addColorStop(0.5, "rgba(235, 224, 200, 0.14)");
      mist.addColorStop(1, "rgba(15, 16, 14, 0)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, h * 0.62, w, h * 0.26);

      rafId = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
