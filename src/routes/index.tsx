import { createFileRoute, Link } from "@tanstack/react-router";
import * as Accordion from "@radix-ui/react-accordion";
import { useEffect, useState } from "react";
import {
  Award, CheckCircle2, ChevronDown, Clock, Egg, Globe2, Handshake, HeartHandshake, MapPin, MessageCircle, Package, ShieldCheck, Smartphone, Sparkles, Star, Truck,
} from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import about from "@/assets/about.jpg";
import { PRODUCTS, SITE, waLink } from "@/config/site";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RZ Business — Vente d'œufs en gros et au détail au Sénégal et en Afrique" },
      { name: "description", content: "RZ Business — Le choix des connaisseurs. Vente en gros & au détail • Commande rapide • Livraison partout au Sénégal et en Afrique." },
      { property: "og:title", content: "RZ Business — Le choix des connaisseurs." },
      { property: "og:description", content: "Vente en gros & au détail • Commande rapide • Livraison partout au Sénégal et en Afrique" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const SLIDES = [
  { src: hero1, alt: "Œufs rouges frais présentés dans un plateau RZ Business" },
  { src: hero2, alt: "Œufs rouges et blancs frais dans un bol en céramique" },
  { src: hero3, alt: "Plateaux d'œufs professionnels pour la vente en gros" },
];

function Index() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Products />
      <Pro />
      <About />
      <Why />
      <Delivery />
      <Payment />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}

function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow: string; title: string; sub?: string; center?: boolean }) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{sub}</p>}
    </Reveal>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-ink-foreground">
      {SLIDES.map((s, k) => (
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          width={1600}
          height={1104}
          loading={k === 0 ? "eager" : "lazy"}
          className={cn("absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1600ms]", k === i ? "animate-kenburns opacity-100" : "opacity-0")}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-ink-fade" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />

      <div className="container-rz flex min-h-[100svh] flex-col justify-end pb-24 pt-32 md:justify-center md:pb-16">
        <div className="max-w-3xl">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-4 !text-primary duration-700">Œufs frais • Rouges & blancs</p>
          <h1 className="mt-5 text-6xl font-semibold leading-[0.95] animate-in fade-in slide-in-from-bottom-6 duration-1000 md:text-8xl">
            RZ <span className="text-gold">Business</span>
          </h1>
          <p className="font-display mt-4 text-3xl italic text-ink-foreground/90 md:text-4xl">Le choix des connaisseurs.</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/75 md:text-lg">« {SITE.tagline} »</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/commande" className="btn-gold">Acheter maintenant</Link>
            <a href="#produits" className="btn-ghost-light">Découvrir nos produits</a>
          </div>
          <div className="mt-10 flex gap-2">
            {SLIDES.map((_, k) => (
              <button key={k} aria-label={`Image ${k + 1}`} onClick={() => setI(k)} className={cn("h-1 rounded-full transition-all", k === i ? "w-10 bg-primary" : "w-5 bg-ink-foreground/30")} />
            ))}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-8 top-1/3 hidden flex-col gap-4 lg:flex xl:right-20">
        {[
          { icon: CheckCircle2, t: "Œufs frais", s: "Rouges & blancs" },
          { icon: Award, t: "Qualité sélectionnée", s: "Contrôle rigoureux" },
          { icon: Truck, t: "Livraison disponible", s: "Sénégal & Afrique" },
        ].map((c, k) => (
          <div key={c.t} className="animate-float flex items-center gap-4 rounded-2xl border border-ink-foreground/15 bg-ink/50 px-5 py-4 shadow-float backdrop-blur-md" style={{ animationDelay: `${k * 0.8}s`, marginLeft: k === 1 ? "-3rem" : 0 }}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-primary-foreground"><c.icon className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold">✓ {c.t}</p>
              <p className="text-xs text-ink-foreground/60">{c.s}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Egg, t: "Œufs frais" },
    { icon: Package, t: "Gros & détail" },
    { icon: Truck, t: "Livraison Sénégal & Afrique" },
    { icon: Smartphone, t: "Commande rapide" },
  ];
  return (
    <section className="relative z-10 -mt-10">
      <div className="container-rz">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-float lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.t} className="flex items-center gap-4 bg-card px-5 py-6 md:px-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-primary-deep"><it.icon className="h-5 w-5" /></span>
              <span className="text-sm font-semibold md:text-base">{it.t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="produits" className="py-24 md:py-32">
      <div className="container-rz">
        <SectionHead eyebrow="La sélection" title="Nos produits" sub="Découvrez notre sélection d'œufs pour particuliers et professionnels. Disponibles en œufs rouges et en œufs blancs." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, k) => (
            <Reveal key={p.id} delay={k * 100}><ProductCard p={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pro() {
  return (
    <section className="container-rz">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-ink-foreground md:px-16 md:py-20">
        <div className="absolute -right-20 -top-20 h-80 w-64 rounded-[50%] border border-primary/30" />
        <div className="absolute -right-6 top-10 h-72 w-56 rounded-[50%] bg-gold opacity-10 blur-2xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow !text-primary">Professionnels</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">Des solutions pour les professionnels</h2>
            <p className="mt-5 max-w-xl text-ink-foreground/70">« Restaurants, hôtels, boutiques, pâtisseries, revendeurs et grossistes : RZ Business vous accompagne avec des solutions adaptées à vos besoins. »</p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <a href={waLink("Bonjour RZ Business 👋, je suis un professionnel et je souhaite demander un devis.")} target="_blank" rel="noreferrer" className="btn-gold">Demander un devis</a>
            <p className="text-xs text-ink-foreground/50">Réponse rapide sur WhatsApp</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function About() {
  const values = [
    { icon: Award, t: "Qualité" },
    { icon: ShieldCheck, t: "Confiance" },
    { icon: HeartHandshake, t: "Service" },
  ];
  return (
    <section id="a-propos" className="py-24 md:py-32">
      <div className="container-rz grid items-center gap-14 md:grid-cols-2">
        <Reveal className="relative">
          <img src={about} alt="Œuf frais sélectionné à la main par RZ Business" loading="lazy" width={1200} height={1408} className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-float" />
          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-card p-5 shadow-float md:-right-8">
            <p className="font-display text-4xl font-bold text-gold">100%</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Fraîcheur contrôlée</p>
          </div>
        </Reveal>
        <div>
          <SectionHead center={false} eyebrow="À propos" title="L'exigence RZ Business" sub="« Nous mettons la qualité, la fraîcheur et la satisfaction de nos clients au cœur de notre service. »" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.map((v, k) => (
              <Reveal key={v.t} delay={k * 100} className="rounded-2xl border border-border bg-cream p-6">
                <v.icon className="h-6 w-6 text-primary-deep" />
                <p className="font-display mt-4 text-2xl font-semibold">{v.t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: Sparkles, t: "Fraîcheur", d: "Des produits sélectionnés avec soin." },
    { icon: Award, t: "Qualité", d: "Une attention particulière portée à la qualité." },
    { icon: Clock, t: "Rapidité", d: "Une commande simple et rapide." },
    { icon: Truck, t: "Livraison", d: "Des solutions adaptées au Sénégal et à l'Afrique." },
  ];
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-rz">
        <SectionHead eyebrow="Nos engagements" title="Pourquoi RZ Business ?" />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, k) => (
            <Reveal key={it.t} delay={k * 100} className="group h-full rounded-3xl bg-card p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-float">
              <span className="font-display text-sm text-muted-foreground">0{k + 1}</span>
              <span className="mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-gold text-primary-foreground shadow-gold transition group-hover:rotate-6"><it.icon className="h-6 w-6" /></span>
              <h3 className="mt-6 text-3xl font-semibold">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AfricaMap() {
  return (
    <svg viewBox="0 0 300 330" className="h-full w-full" aria-label="Carte stylisée de l'Afrique">
      <defs>
        <linearGradient id="af" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.86 0.13 88)" stopOpacity=".35" />
          <stop offset="1" stopColor="oklch(0.68 0.13 72)" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <path d="M95 18 L150 12 L185 30 L215 28 L240 58 L262 92 L290 110 L272 150 L250 170 L240 210 L222 240 L210 280 L180 315 L160 318 L148 290 L140 250 L128 215 L110 195 L80 182 L48 175 L22 150 L12 118 L25 82 L52 52 Z" fill="url(#af)" stroke="oklch(0.78 0.14 80)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="22" cy="120" r="7" fill="oklch(0.8 0.145 82)" />
      <circle cx="22" cy="120" r="16" fill="none" stroke="oklch(0.8 0.145 82)" strokeOpacity=".5"><animate attributeName="r" from="8" to="28" dur="2.4s" repeatCount="indefinite" /><animate attributeName="opacity" from="1" to="0" dur="2.4s" repeatCount="indefinite" /></circle>
      {([[90, 140], [150, 90], [200, 180], [170, 260], [240, 120]] as const).map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M22 120 Q ${(22 + x) / 2} ${Math.min(y, 120) - 50} ${x} ${y}`} fill="none" stroke="oklch(0.8 0.145 82)" strokeOpacity=".5" strokeWidth="1" />
          <circle cx={x} cy={y} r="3.5" fill="oklch(0.8 0.145 82)" />
        </g>
      ))}
    </svg>
  );
}

function Delivery() {
  return (
    <section id="livraison" className="bg-ink py-24 text-ink-foreground md:py-32">
      <div className="container-rz grid items-center gap-14 md:grid-cols-2">
        <div>
          <p className="eyebrow !text-primary">Livraison</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] md:text-6xl">Livraison partout au Sénégal et en Afrique</h2>
          <p className="mt-6 max-w-lg text-ink-foreground/70">« Où que vous soyez, RZ Business vous accompagne avec des solutions de livraison adaptées à votre destination. »</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink-foreground/15 p-6"><p className="text-3xl">🇸🇳</p><p className="font-display mt-3 text-2xl">Sénégal</p><p className="text-sm text-ink-foreground/60">Dakar, banlieue et régions</p></div>
            <div className="rounded-2xl border border-ink-foreground/15 p-6"><Globe2 className="h-8 w-8 text-primary" /><p className="font-display mt-3 text-2xl">Afrique</p><p className="text-sm text-ink-foreground/60">Selon votre destination</p></div>
          </div>
          <a href={waLink("Bonjour RZ Business 👋, je souhaite vérifier si vous livrez dans ma zone : ")} target="_blank" rel="noreferrer" className="btn-gold mt-10"><MapPin className="h-4 w-4" /> Vérifier ma zone de livraison</a>
        </div>
        <Reveal className="mx-auto aspect-square w-full max-w-md"><AfricaMap /></Reveal>
      </div>
    </section>
  );
}

function Payment() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-rz">
        <SectionHead eyebrow="Paiement" title="Payez simplement" sub={`Numéro de paiement : ${SITE.phoneDisplay}`} />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {[
            { name: "Wave", cls: "bg-wave" },
            { name: "Orange Money", cls: "bg-orange-money" },
          ].map((m) => (
            <Reveal key={m.name} className="flex items-center gap-6 rounded-3xl border border-border bg-card p-8 shadow-soft">
              <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-xl font-bold text-ink-foreground", m.cls)}>{m.name[0]}</span>
              <div>
                <h3 className="text-3xl font-semibold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">Paiement par {m.name}</p>
                <p className="mt-1 font-semibold">{SITE.phoneDisplay}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={waLink("Bonjour RZ Business 👋, je souhaite confirmer mon paiement.")} target="_blank" rel="noreferrer" className="btn-whatsapp"><MessageCircle className="h-4 w-4" /> Payer / confirmer sur WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

// Témoignages de démonstration — à remplacer par de vrais avis clients.
const TESTIMONIALS = [
  { name: "Aminata", city: "Dakar", text: "Des œufs toujours frais et une livraison rapide. Je recommande RZ Business à toute ma famille." },
  { name: "Moussa", city: "Thiès", text: "Je commande en gros pour ma boutique, le service est sérieux et la qualité constante." },
  { name: "Fatou", city: "Saint-Louis", text: "Commande simple sur WhatsApp, paiement Wave, tout s'est très bien passé." },
];

function Testimonials() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-rz">
        <SectionHead eyebrow="Témoignages" title="Ils nous font confiance" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, k) => (
            <Reveal key={t.name} delay={k * 100} className="h-full rounded-3xl bg-card p-8 shadow-soft">
              <div className="flex gap-1 text-primary">{Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-4 w-4 fill-current" />)}</div>
              <p className="font-display mt-5 text-2xl leading-snug">« {t.text} »</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold font-semibold text-primary-foreground">{t.name[0]}</span>
                <div><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.city}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Quels types d'œufs proposez-vous ?", a: "Nous proposons des œufs frais rouges et blancs : la tablette de 30 œufs blancs à 2 500 FCFA, les plateaux de 30, les lots de 2 plateaux et les cartons de 300 ou 360 œufs." },
  { q: "Puis-je commander en gros ?", a: "Oui. Nos cartons de 10 plateaux (300 œufs) et cartons professionnels (360 œufs) sont pensés pour les revendeurs et professionnels. Demandez un devis pour de grandes quantités." },
  { q: "Puis-je commander au détail ?", a: "Oui, vous pouvez commander dès un plateau de 30 œufs." },
  { q: "Livrez-vous au Sénégal ?", a: "Oui, nous livrons partout au Sénégal : Dakar, banlieue et régions." },
  { q: "Livrez-vous en Afrique ?", a: "Oui, nous proposons des solutions de livraison adaptées à votre destination en Afrique. Contactez-nous sur WhatsApp pour connaître les conditions." },
  { q: "Quels moyens de paiement acceptez-vous ?", a: `Wave et Orange Money, au ${SITE.phoneDisplay}.` },
  { q: "Comment confirmer ma commande ?", a: "Après avoir rempli le formulaire de commande, un récapitulatif est envoyé automatiquement sur WhatsApp pour confirmation." },
];

function Faq() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-rz max-w-3xl">
        <SectionHead eyebrow="FAQ" title="Questions fréquentes" />
        <Accordion.Root type="single" collapsible className="mt-14 divide-y divide-border border-y border-border">
          {FAQ.map((f) => (
            <Accordion.Item key={f.q} value={f.q}>
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-semibold transition hover:text-primary-deep">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { icon: Smartphone, t: SITE.phoneDisplay },
    { icon: MessageCircle, t: "WhatsApp" },
    { icon: Handshake, t: "Wave • Orange Money" },
    { icon: Globe2, t: "Sénégal & Afrique" },
  ];
  return (
    <section id="contact" className="pb-24 md:pb-32">
      <div className="container-rz">
        <Reveal className="grid gap-10 overflow-hidden rounded-[2rem] border border-border bg-cream p-8 md:grid-cols-2 md:p-14">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">RZ Business</h2>
            <p className="font-display mt-2 text-2xl italic text-muted-foreground">Le choix des connaisseurs.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn-whatsapp"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              <Link to="/commande" className="btn-ink">Commander</Link>
            </div>
          </div>
          <ul className="grid gap-3">
            {rows.map((r) => (
              <li key={r.t} className="flex items-center gap-4 rounded-2xl bg-card px-5 py-4 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-primary-deep"><r.icon className="h-5 w-5" /></span>
                <span className="font-semibold">{r.t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
