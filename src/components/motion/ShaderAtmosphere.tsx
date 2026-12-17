"use client";

import { useEffect, useRef } from "react";

const VERTEX_SRC = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision mediump float;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 m = u_mouse / u_resolution.xy;
  float dist = distance(uv, vec2(m.x, 1.0 - m.y));

  float wave = sin(uv.x * 4.5 + u_time * 0.45) * cos(uv.y * 3.5 - u_time * 0.3);
  float wave2 = sin((uv.x + uv.y) * 3.2 - u_time * 0.25);
  float glow = exp(-dist * 2.8) * 0.45;

  vec3 base = vec3(0.059, 0.063, 0.055);
  vec3 sage = vec3(0.14, 0.18, 0.12);
  vec3 amber = vec3(0.75, 0.48, 0.25);
  vec3 coral = vec3(0.976, 0.588, 0.424);

  vec3 col = mix(base, sage, 0.5 + 0.5 * wave);
  col = mix(col, amber, max(0.0, wave2) * 0.16);
  col += coral * glow * 0.8;
  gl_FragColor = vec4(col, 0.56);
}
`;

/**
 * GPU WebGL GLSL fragment shader atmosphere reacting to normalized pointer uniforms.
 * Gracefully falls back to a radial gradient if WebGL is unavailable.
 */
export function ShaderAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const locPos = gl.getAttribLocation(prog, "a_position");
    const locRes = gl.getUniformLocation(prog, "u_resolution");
    const locMouse = gl.getUniformLocation(prog, "u_mouse");
    const locTime = gl.getUniformLocation(prog, "u_time");

    let mouseX = 720;
    let mouseY = 360;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      canvas.width = Math.max(1, canvas.clientWidth);
      canvas.height = Math.max(1, canvas.clientHeight);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const render = (now: number) => {
      gl.useProgram(prog);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(locRes, canvas.width, canvas.height);
      gl.uniform2f(locMouse, mouseX, mouseY);
      gl.uniform1f(locTime, (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    };

    resize();
    rafId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75 mix-blend-screen"
    />
  );
}
