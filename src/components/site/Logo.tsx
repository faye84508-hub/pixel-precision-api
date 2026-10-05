import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-3", className)} aria-label="RZ Business — Accueil">
      <span className="relative grid h-11 w-9 place-items-center">
        <svg viewBox="0 0 36 44" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="rzg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="oklch(0.88 0.12 88)" />
              <stop offset="1" stopColor="oklch(0.68 0.13 72)" />
            </linearGradient>
          </defs>
          <path d="M18 1.5C9 1.5 2 15 2 26a16 16 0 0 0 32 0C34 15 27 1.5 18 1.5z" fill="none" stroke="url(#rzg)" strokeWidth="1.6" />
        </svg>
        <span className="font-display relative mt-2 text-base font-bold text-gold">RZ</span>
      </span>
      <span className="leading-none">
        <span className={cn("font-display block text-2xl font-semibold", light ? "text-ink-foreground" : "text-foreground")}>
          RZ <span className="text-gold">Business</span>
        </span>
        <span className={cn("mt-1 block text-[10px] uppercase tracking-[0.3em]", light ? "text-ink-foreground/60" : "text-muted-foreground")}>
          Le choix des connaisseurs
        </span>
      </span>
    </Link>
  );
}
