import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("grid w-full grid-cols-1 gap-4 md:grid-cols-3", className)}>
      {children}
    </div>
  );
}

export function BentoCard({
  name,
  description,
  Icon,
  className,
  children,
  content,
  dark = false,
}: {
  name: string;
  description: string;
  Icon: React.ElementType;
  className?: string;
  children?: ReactNode;
  content?: ReactNode;
  dark?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors duration-300",
        dark
          ? "border-brand-900 bg-brand-950 text-white hover:border-brand-700"
          : "border-stone-200 bg-white hover:border-brand-300",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: dark
            ? "radial-gradient(320px circle at 24px 24px, color-mix(in srgb, var(--color-brand-200) 18%, transparent), transparent 70%)"
            : "radial-gradient(320px circle at 24px 24px, var(--color-brand-100), transparent 70%)",
        }}
      />
      {content ? (
        <div className="relative">{content}</div>
      ) : (
        <div className="relative">
          <div className="mb-4 inline-flex rounded-lg bg-brand-50 p-2 text-brand-700">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="title-2">{name}</h3>
          <p className="body-6 mt-2 text-stone-600">{description}</p>
        </div>
      )}
      {children ? <div className="relative mt-6">{children}</div> : null}
    </article>
  );
}
