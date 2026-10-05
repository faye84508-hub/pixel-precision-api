import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { SITE, waLink } from "@/config/site";

const LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Produits", href: "/#produits" },
  { label: "Panier", href: "/panier" },
  { label: "Livraison", href: "/#livraison" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="h-px bg-gold opacity-60" />
      <div className="container-rz grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="font-display mt-6 text-2xl italic text-ink-foreground/90">{SITE.slogan}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/60">« {SITE.tagline} »</p>
        </div>
        <div>
          <p className="eyebrow !text-primary">Navigation</p>
          <ul className="mt-5 grid gap-3 text-sm">
            {LINKS.map((l) => (
              <li key={l.label}><a href={l.href} className="text-ink-foreground/70 transition hover:text-primary">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-primary">Commander</p>
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-5 flex items-center gap-3 text-lg font-semibold hover:text-primary">
            <MessageCircle className="h-5 w-5 text-primary" /> WhatsApp : {SITE.phoneDisplay}
          </a>
          <p className="mt-3 text-sm text-ink-foreground/60">Paiement : Wave + Orange Money</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="container-rz py-6 text-center text-xs text-ink-foreground/50">© 2026 RZ Business — Tous droits réservés.</p>
      </div>
    </footer>
  );
}
