"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Box, RotateCcw, ScanLine } from "lucide-react";

/**
 * Spiny3D-style interactive 3D mesh/wireframe stage with pointer drag orbit,
 * wireframe toggle, spring camera reset, holographic laser scan, and telemetry HUD.
 */
export function InteractiveStage3D() {
  const [rot, setRot] = useState({ x: -16, y: 28 });
  const [wireframe, setWireframe] = useState(false);
  const [scanning, setScanning] = useState(true);
  const [dragging, setDragging] = useState(false);

  const resetCamera = () => setRot({ x: -16, y: 28 });

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-[#0b0d0a] text-[#f3f3ec] shadow-2xl">
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>SPINY3D // INTERACTIVE STAGE</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
              wireframe
                ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                : "border-white/15 text-white/75 hover:text-white"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>{wireframe ? "Wireframe: ON" : "Wireframe: OFF"}</span>
          </button>
          <button
            type="button"
            onClick={() => setScanning((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 transition-colors ${
              scanning
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/15 text-white/75 hover:text-white"
            }`}
          >
            <ScanLine className="h-3.5 w-3.5" />
            <span>Laser Scan</span>
          </button>
          <button
            type="button"
            onClick={resetCamera}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-white/75 transition-colors hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        onPointerDown={() => setDragging(true)}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        onPointerMove={(e) => {
          if (!dragging) return;
          setRot((prev) => ({
            x: Math.max(-65, Math.min(65, prev.x - e.movementY * 0.6)),
            y: prev.y + e.movementX * 0.75,
          }));
        }}
        className="relative flex h-[320px] cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing"
        style={{ perspective: "900px" }}
      >
        {/* Floor Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* 3D Isometric Cube / Volumetric Mesh */}
        <motion.div
          animate={{ rotateX: rot.x, rotateY: rot.y }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-36 w-36"
        >
          {[
            "translateZ(72px)",
            "rotateY(180deg) translateZ(72px)",
            "rotateY(90deg) translateZ(72px)",
            "rotateY(-90deg) translateZ(72px)",
            "rotateX(90deg) translateZ(72px)",
            "rotateX(-90deg) translateZ(72px)",
          ].map((transform, idx) => (
            <div
              key={idx}
              style={{ transform }}
              className={`absolute inset-0 flex items-center justify-center rounded-xl border transition-colors ${
                wireframe
                  ? "border-emerald-400/80 bg-emerald-500/5"
                  : "border-white/25 bg-gradient-to-br from-emerald-500/20 to-[#161815]/90"
              }`}
            >
              <span className="font-mono text-[10px] text-emerald-300/70">
                V{idx + 1}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Holographic Laser Scan Sweep */}
        {scanning && (
          <motion.div
            aria-hidden="true"
            animate={{ y: ["-140px", "140px", "-140px"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-12 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_16px_rgba(52,211,153,0.9)]"
          />
        )}
      </div>

      {/* Telemetry Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3 font-mono text-[10px] text-[#a8ada4]">
        <span>DRAG TO ORBIT · ROTATION ({Math.round(rot.x)}°, {Math.round(rot.y)}°)</span>
        <span>FORMAT: GLB / VOLUMETRIC MESH · 60 FPS</span>
      </div>
    </div>
  );
}
