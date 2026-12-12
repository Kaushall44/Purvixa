"use client";

import { useEffect, useRef } from "react";
import { SmoothLink } from "@/components/smooth-link";
import type { ComponentProps, ReactNode } from "react";

type ElasticLinkProps = ComponentProps<typeof SmoothLink>;
type OutlinePoint = { x: number; y: number; nx: number; ny: number; distance: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function capsuleOutline(width: number, height: number): { points: OutlinePoint[]; perimeter: number } {
  const radius = Math.min(height / 2, width / 2);
  const points: OutlinePoint[] = [];
  const push = (x: number, y: number, nx: number, ny: number) => points.push({ x, y, nx, ny, distance: 0 });
  const straightSteps = 12;
  const arcSteps = 18;

  for (let i = 0; i <= straightSteps; i++) {
    push(radius + (width - 2 * radius) * i / straightSteps, 0, 0, -1);
  }
  for (let i = 1; i <= arcSteps; i++) {
    const angle = -Math.PI / 2 + Math.PI * i / arcSteps;
    push(width - radius + radius * Math.cos(angle), radius + radius * Math.sin(angle), Math.cos(angle), Math.sin(angle));
  }
  for (let i = 1; i <= straightSteps; i++) {
    push(width - radius - (width - 2 * radius) * i / straightSteps, height, 0, 1);
  }
  for (let i = 1; i <= arcSteps; i++) {
    const angle = Math.PI / 2 + Math.PI * i / arcSteps;
    push(radius + radius * Math.cos(angle), radius + radius * Math.sin(angle), Math.cos(angle), Math.sin(angle));
  }

  for (let i = 1; i < points.length; i++) {
    points[i].distance = points[i - 1].distance + Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  }
  const perimeter = points[points.length - 1].distance + Math.hypot(points[0].x - points[points.length - 1].x, points[0].y - points[points.length - 1].y);
  return { points, perimeter };
}

function polygon(points: OutlinePoint[], width: number, height: number, deformAt?: { x: number; y: number; strength: number }, perimeter = 1) {
  let nearestIndex = 0;
  if (deformAt) {
    let nearestDistance = Infinity;
    points.forEach((point, index) => {
      const distance = Math.hypot(point.x - deformAt.x, point.y - deformAt.y);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
  }

  const centerDistance = points[nearestIndex].distance;
  const amplitude = Math.min(height * 0.28, 14) * (deformAt?.strength ?? 0);
  const coordinates = points.map((point) => {
    let offset = 0;
    if (deformAt) {
      const around = Math.abs(point.distance - centerDistance);
      const along = Math.min(around, perimeter - around);
      const dent = Math.exp(-(along * along) / (2 * 25 * 25));
      const shoulderA = Math.exp(-((along - 42) ** 2) / (2 * 18 * 18));
      const shoulderB = Math.exp(-((along + 42) ** 2) / (2 * 18 * 18));
      offset = amplitude * (-dent + 0.24 * (shoulderA + shoulderB));
    }
    return `${((point.x + point.nx * offset) / width * 100).toFixed(2)}% ${((point.y + point.ny * offset) / height * 100).toFixed(2)}%`;
  });
  return `polygon(${coordinates.join(",")})`;
}

export function ElasticSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const relaxTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const returnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frame = useRef<number | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const centered = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const wrapper = wrapperRef.current;
    const link = wrapper?.querySelector<HTMLElement>("a,button");
    if (!wrapper || !link) return;
    const fill = getComputedStyle(link).backgroundColor;
    link.classList.add("elastic-button");
    link.style.setProperty("--elastic-fill", fill);
    const initialRect = link.getBoundingClientRect();
    if (initialRect.width && initialRect.height) {
      const initialOutline = capsuleOutline(initialRect.width, initialRect.height);
      link.style.setProperty("--elastic-shape", polygon(initialOutline.points, initialRect.width, initialRect.height));
    }

    const restoreShape = (delay: number) => {
      if (relaxTimer.current) clearTimeout(relaxTimer.current);
      relaxTimer.current = setTimeout(() => {
        centered.current = false;
        pointer.current = null;
        link.removeAttribute("data-elastic-center");
        link.setAttribute("data-elastic-return", "true");
        const rect = link.getBoundingClientRect();
        if (rect.width && rect.height) {
          const outline = capsuleOutline(rect.width, rect.height);
          link.style.setProperty("--elastic-shape", polygon(outline.points, rect.width, rect.height));
        }
        relaxTimer.current = null;
        if (returnTimer.current) clearTimeout(returnTimer.current);
        returnTimer.current = setTimeout(() => {
          link.removeAttribute("data-elastic-return");
          returnTimer.current = null;
        }, 430);
      }, delay);
    };

    const renderShape = () => {
      frame.current = null;
      if (!pointer.current) return;
      const rect = link.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const outline = capsuleOutline(rect.width, rect.height);
      const localX = pointer.current.x - rect.left;
      const localY = pointer.current.y - rect.top;
      const nearestX = clamp(pointer.current.x, rect.left, rect.right);
      const nearestY = clamp(pointer.current.y, rect.top, rect.bottom);
      const distance = Math.hypot(pointer.current.x - nearestX, pointer.current.y - nearestY);
      const strength = clamp(1 - distance / 125, 0, 1);
      link.style.setProperty("--elastic-shape", polygon(outline.points, rect.width, rect.height, { x: localX, y: localY, strength }, outline.perimeter));
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current = { x: event.clientX, y: event.clientY };
      const rect = link.getBoundingClientRect();
      const nearestX = clamp(event.clientX, rect.left, rect.right);
      const nearestY = clamp(event.clientY, rect.top, rect.bottom);
      const distance = Math.hypot(event.clientX - nearestX, event.clientY - nearestY);

      if (distance > 125) {
        pointer.current = null;
        centered.current = false;
        link.removeAttribute("data-elastic-center");
        restoreShape(145);
        return;
      }

      if (relaxTimer.current) {
        clearTimeout(relaxTimer.current);
        relaxTimer.current = null;
      }
      if (returnTimer.current) {
        clearTimeout(returnTimer.current);
        returnTimer.current = null;
        link.removeAttribute("data-elastic-return");
      }
      restoreShape(50);

      const textRange = document.createRange();
      textRange.selectNodeContents(link);
      const textBounds = textRange.getBoundingClientRect();
      const isCenter = event.clientX >= textBounds.left - 12
        && event.clientX <= textBounds.right + 12
        && event.clientY >= rect.top + rect.height * 0.12
        && event.clientY <= rect.bottom - rect.height * 0.12;
      if (isCenter && !centered.current) {
        centered.current = true;
        link.setAttribute("data-elastic-center", "true");
      } else if (!isCenter && centered.current) {
        centered.current = false;
        link.removeAttribute("data-elastic-center");
      } else if (isCenter && centered.current) {
        return;
      }
      if (frame.current === null) frame.current = requestAnimationFrame(renderShape);
    };

    const onBlur = () => restoreShape(145);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onBlur);
      if (relaxTimer.current) clearTimeout(relaxTimer.current);
      if (returnTimer.current) clearTimeout(returnTimer.current);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      link.removeAttribute("data-elastic-center");
      link.removeAttribute("data-elastic-return");
      link.classList.remove("elastic-button");
      link.style.removeProperty("--elastic-shape");
      link.style.removeProperty("--elastic-fill");
    };
  }, []);

  return <div ref={wrapperRef} className={`inline-flex ${className}`}>{children}</div>;
}

export function ElasticLink({ className = "", ...props }: ElasticLinkProps) {
  return <ElasticSurface><SmoothLink {...props} className={className}>{props.children}</SmoothLink></ElasticSurface>;
}
