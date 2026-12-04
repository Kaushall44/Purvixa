import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  /** travel duration in seconds */
  duration?: number;
  /** beam ring thickness in px */
  borderWidth?: number;
}

export function BorderBeam({ className, duration = 7, borderWidth = 1.5 }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 rounded-[inherit] animate-beam", className)}
      style={
        {
          padding: `${borderWidth}px`,
          background:
            "conic-gradient(from var(--angle), transparent 0%, transparent 78%, var(--color-brand-500) 88%, var(--color-brand-300) 94%, transparent 100%) border-box",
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
