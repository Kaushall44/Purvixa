import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  /** duplicate content for the seamless loop */
  repeat?: number;
  pauseOnHover?: boolean;
}

export function Marquee({ children, className, repeat = 2, pauseOnHover = true }: MarqueeProps) {
  return (
    <div className={cn("mask-fade-x flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex min-w-full shrink-0 animate-marquee items-center gap-8 pr-8",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {Array.from({ length: repeat }).map((_, i) => (
          <div key={i} className="flex items-center gap-8" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
