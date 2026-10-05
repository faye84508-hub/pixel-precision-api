import { Link, useLocation } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export const NAV = [
  { label: "Accueil", href: "/" },
  { label: "Produits", href: "/#produits" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Livraison", href: "/#livraison" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const { count, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        overHero ? "bg-transparent py-5" : "border-b border-border/60 bg-background/85 py-3 shadow-soft backdrop-blur-xl",
      )}
    >
      <div className="container-rz flex items-center justify-between gap-6">
        <Logo light={overHero} />
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className={cn(
                "relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full",
                overHero ? "text-ink-foreground/85 hover:text-ink-foreground" : "text-foreground/75 hover:text-foreground",
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/panier"
            aria-label={`Panier (${count})`}
            className={cn(
              "relative grid h-11 w-11 place-items-center rounded-full transition-colors",
              overHero ? "text-ink-foreground hover:bg-ink-foreground/10" : "text-foreground hover:bg-muted",
            )}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span key={bump} className="animate-bump absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
          <Link to="/commande" className="btn-gold hidden !py-2.5 sm:inline-flex">Commander</Link>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className={cn("grid h-11 w-11 place-items-center rounded-full lg:hidden", overHero ? "text-ink-foreground" : "text-foreground")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="container-rz mt-3 lg:hidden">
          <nav className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-3 shadow-float">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base font-medium text-foreground hover:bg-muted">
                {n.label}
              </a>
            ))}
            <Link to="/commande" className="btn-gold mt-2 w-full">Commander</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
