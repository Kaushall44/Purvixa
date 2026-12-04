"use client";

import { m, type Variants } from "motion/react";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";
import { EASE, REVEAL_DURATION } from "@/lib/motion";

type By = "word" | "char" | "line";
type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface TextAnimateProps {
  children: string;
  className?: string;
  by?: By;
  /** per-word stagger in seconds */
  stagger?: number;
  as?: Tag;
}

function splitIntoSegments(text: string, by: By): string[] {
  if (by === "char") return text.split("");
  if (by === "line") return text.split("\n");
  return text.split(/(\s+)/).filter((s) => s.length > 0);
}

const segment: Variants = {
  hidden: { opacity: 0.3, y: 12, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function TextAnimate({
  children,
  className,
  by = "word",
  stagger = 0.045,
  as = "p",
}: TextAnimateProps) {
  const segments = splitIntoSegments(children, by);
  const Tag = m[as] as ElementType;

  return (
    <Tag
      className={cn("whitespace-pre-wrap", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {segments.map((seg, i) => (
        <m.span
          key={`${seg}-${i}`}
          variants={segment}
          transition={{ duration: REVEAL_DURATION, ease: EASE, delay: i * stagger }}
          className="inline-block"
        >
          {seg}
        </m.span>
      ))}
    </Tag>
  );
}
