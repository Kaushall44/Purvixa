"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { HALFTONE_NAVY } from "@/lib/halftone-colors";

type HalftoneProps = {
  className?: string;
  color?: [number, number, number];
  density?: number;
  center?: [number, number];
};

const DEFAULT_CENTER: [number, number] = [0.5, 0.5];

const VERTEX = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform vec2 u_resolution;
uniform vec2 u_center;
uniform vec3 u_color;
uniform float u_cell;
out vec4 outColor;
void main() {
  vec2 pixel = v_uv * u_resolution;
  vec2 centered = (v_uv - u_center) * vec2(u_resolution.x / u_resolution.y, 1.0);
  float radius = length(centered);
  float edge = 1.0 - smoothstep(0.40, 0.55, radius);
  float falloff = 1.0 - smoothstep(0.045, 0.40, radius);

  // Keep a square cell lattice and circular dots: no polar warping or angular wobble.
  vec2 lattice = pixel - 0.5 * u_resolution;
  vec2 local = mod(lattice + 0.5 * u_cell, vec2(u_cell)) - vec2(u_cell * 0.5);
  float dotRadius = mix(0.8, u_cell * 0.34, falloff);
  float distanceToDot = length(local);
  float aa = max(0.65, u_cell * 0.045);
  float dotMask = 1.0 - smoothstep(dotRadius - aa, dotRadius + aa, distanceToDot);
  float alpha = dotMask * edge * 0.88;
  // The canvas uses premultiplied alpha for clean antialiased edges over paper.
  outColor = vec4(u_color * alpha, alpha);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function Halftone({ className = "", color = HALFTONE_NAVY, density = 12, center = DEFAULT_CENTER }: HalftoneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const fallback = canvas.parentElement?.querySelector<HTMLElement>(".halftone-fallback");
    let disposed = false;
    let gl: WebGL2RenderingContext | null = null;
    let sizeObserver: ResizeObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    let vertex: WebGLShader | null = null;
    let fragment: WebGLShader | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;

    const initialize = () => {
      if (disposed || gl) return;
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
      if (!context) return;
      gl = context;
      vertex = compile(context, context.VERTEX_SHADER, VERTEX);
      fragment = compile(context, context.FRAGMENT_SHADER, FRAGMENT);
      if (!vertex || !fragment) return;
      const linkedProgram = context.createProgram();
      if (!linkedProgram) return;
      program = linkedProgram;
      context.attachShader(linkedProgram, vertex);
      context.attachShader(linkedProgram, fragment);
      context.linkProgram(linkedProgram);
      if (!context.getProgramParameter(linkedProgram, context.LINK_STATUS)) return;
      if (fallback) fallback.style.display = "none";

      buffer = context.createBuffer();
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), context.STATIC_DRAW);
      context.useProgram(linkedProgram);
      const position = context.getAttribLocation(linkedProgram, "a_position");
      context.enableVertexAttribArray(position);
      context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);
      context.disable(context.BLEND);

      const render = () => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1);
        const width = Math.round(rect.width * dpr);
        const height = Math.round(rect.height * dpr);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        context.viewport(0, 0, width, height);
        context.clearColor(0, 0, 0, 0);
        context.clear(context.COLOR_BUFFER_BIT);
        context.uniform2f(context.getUniformLocation(linkedProgram, "u_resolution"), width, height);
        context.uniform2f(context.getUniformLocation(linkedProgram, "u_center"), center[0], 1 - center[1]);
        context.uniform3f(context.getUniformLocation(linkedProgram, "u_color"), color[0], color[1], color[2]);
        context.uniform1f(context.getUniformLocation(linkedProgram, "u_cell"), density * dpr);
        context.drawArrays(context.TRIANGLE_STRIP, 0, 4);
      };

      sizeObserver = new ResizeObserver(render);
      sizeObserver.observe(canvas);
      render();
    };

    if ("IntersectionObserver" in window) {
      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          visibilityObserver?.disconnect();
          initialize();
        }
      }, { rootMargin: "180px" });
      visibilityObserver.observe(canvas);
    } else initialize();

    return () => {
      disposed = true;
      visibilityObserver?.disconnect();
      sizeObserver?.disconnect();
      if (gl && buffer) gl.deleteBuffer(buffer);
      if (gl && program) gl.deleteProgram(program);
      if (gl && vertex) gl.deleteShader(vertex);
      if (gl && fragment) gl.deleteShader(fragment);
      if (fallback) fallback.style.display = "";
    };
  }, [color, density, center]);

  return <span aria-hidden="true" className={`halftone-shader ${className}`} style={{ "--halftone-size": `${density}px`, "--halftone-color": `rgb(${Math.round(color[0]*255)} ${Math.round(color[1]*255)} ${Math.round(color[2]*255)})` } as CSSProperties}><span className="halftone-fallback"/><canvas ref={canvasRef} className="halftone-canvas" /></span>;
}
