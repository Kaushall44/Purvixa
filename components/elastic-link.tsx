"use client";

import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { SmoothLink } from "@/components/smooth-link";

type Point = { x: number; y: number };

// Sample the perimeter clockwise. Short straight runs disappear on round controls.
function outline(width: number, height: number, radius: number) {
  const points: Point[] = [];
  const corners = [
    [width - radius, radius, height - 2 * radius],
    [width - radius, height - radius, width - 2 * radius],
    [radius, height - radius, height - 2 * radius],
    [radius, radius, width - 2 * radius],
  ];
  corners.forEach(([cx, cy, length], i) => {
    const end = i * Math.PI / 2;
    for (let j = 0; j < 10; j++) {
      const a = end - (10 - j) * Math.PI / 20;
      points.push({ x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) });
    }
    for (let offset = 0; offset < length; offset += 9) {
      points.push({
        x: cx + radius * Math.cos(end) - offset * Math.sin(end),
        y: cy + radius * Math.sin(end) + offset * Math.cos(end),
      });
    }
  });
  return points;
}

function liquidPath(points: Point[], cursor: Point, push: Point, size: number) {
  const force = Math.hypot(push.x, push.y);
  const dx = push.x / (force || 1);
  const dy = push.y / (force || 1);
  const moved = points.map(({ x, y }) => {
    const u = (x - cursor.x) / size;
    const v = (y - cursor.y) / size;
    // Stretch ahead of the pointer and pinch the two sides across its path.
    const ahead = u * dx + v * dy;
    const across = v * dx - u * dy;
    const weight = Math.exp(-((ahead - .3) ** 2 + across ** 2) * 1.7);
    const stretch = force * (.18 + weight);
    const pinch = force * across * weight * 1.35;
    return { x: x + dx * stretch + dy * pinch, y: y + dy * stretch - dx * pinch };
  });
  const mid = (a: Point, b: Point) => `${(a.x + b.x) / 2} ${(a.y + b.y) / 2}`;
  return `M${mid(moved[moved.length - 1], moved[0])}` + moved.map((p, i) =>
    `Q${p.x} ${p.y} ${mid(p, moved[(i + 1) % moved.length])}`
  ).join("") + "Z";
}

export function ElasticSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const surface = ref.current;
    const button = surface?.querySelector<HTMLElement>("a,button");
    const path = surface?.querySelector<SVGPathElement>(".elastic-outline path");
    if (!surface || !button || !path) return;
    const media = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let points: Point[] = [];
    let previous: Point | undefined;
    let cursor = { x: 0, y: 0 };
    let push = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let size = 0;
    let frame = 0;
    let lastTime = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = undefined;
      push = { x: 0, y: 0 };
      target = { x: 0, y: 0 };
      surface.removeAttribute("data-liquid");
      surface.style.removeProperty("--liquid-ink");
    };

    const draw = (now: number) => {
      const dt = Math.min(40, Math.max(1, now - lastTime));
      lastTime = now;
      const follow = 1 - Math.exp(-dt / 27);
      push.x += (target.x - push.x) * follow;
      push.y += (target.y - push.y) * follow;
      const decay = Math.exp(-dt / 64);
      target.x *= decay;
      target.y *= decay;
      if (Math.hypot(push.x, push.y) + Math.hypot(target.x, target.y) < .12) {
        reset();
        return;
      }
      path.setAttribute("d", liquidPath(points, cursor, push, size));
      surface.setAttribute("data-liquid", "");
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType === "touch" || button.matches(":disabled")) return;
      const box = button.getBoundingClientRect();
      if (!box.width || !box.height) return;
      cursor = { x: event.clientX - box.left, y: event.clientY - box.top };
      const dx = previous ? cursor.x - previous.x : event.movementX;
      const dy = previous ? cursor.y - previous.y : event.movementY;
      previous = cursor;
      const distance = Math.hypot(dx, dy);
      if (!distance) return;
      if (!frame) {
        const style = getComputedStyle(button);
        size = Math.min(box.height, box.width, 64);
        points = outline(box.width, box.height, Math.min(box.height / 2, box.width / 2, parseFloat(style.borderRadius)));
        surface.style.setProperty("--liquid-ink", style.color);
        path.style.fill = style.backgroundColor;
        path.style.stroke = style.borderTopColor;
        path.style.strokeWidth = style.borderTopWidth;
        lastTime = performance.now() - 16;
        frame = requestAnimationFrame(draw);
      }
      const strength = size * Math.min(.26, .12 + distance * .012) / distance;
      target = { x: dx * strength, y: dy * strength };
    };

    const leave = () => { previous = undefined; };
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerleave", leave);
    button.addEventListener("pointercancel", reset);
    media.addEventListener("change", reset);
    return () => {
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", leave);
      button.removeEventListener("pointercancel", reset);
      media.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <span ref={ref} className={`elastic-surface ${className}`}>
      <svg className="elastic-outline" aria-hidden="true"><path /></svg>
      {children}
    </span>
  );
}

export function ElasticLink(props: ComponentProps<typeof SmoothLink>) {
  return <ElasticSurface><SmoothLink {...props} /></ElasticSurface>;
}

export function RoundButton({ className = "", ...props }: ComponentProps<"button">) {
  return (
    <ElasticSurface>
      <button type="button" className={`round-button ${className}`} {...props} />
    </ElasticSurface>
  );
}
