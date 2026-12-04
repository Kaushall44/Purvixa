import { cn } from "@/lib/utils";

interface ShineBorderProps {
  className?: string;
  /** shine travel duration in seconds */
  duration?: number;
  shineColor?: string;
  /** ring thickness in px */
  borderWidth?: number;
}

export function ShineBorder({
  className,
  duration = 6,
  shineColor = "var(--color-brand-400)",
  borderWidth = 1.5,
}: ShineBorderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] animate-shine",
        className,
      )}
      style={
        {
          padding: `${borderWidth}px`,
          background: `linear-gradient(120deg, transparent 38%, ${shineColor} 50%, transparent 62%) 0 0 / 220% 100% no-repeat border-box`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          animationDuration: `${duration}s`,
        } as React.CSSProperties
      }
    />
  );
}
