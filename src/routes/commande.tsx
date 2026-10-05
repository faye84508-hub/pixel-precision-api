import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";
import { useState } from "react";
import { PAYMENTS, SITE, ZONES, formatFCFA, waLink } from "@/config/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/commande")({
  head: () => ({
    meta: [
      { title: "Commander — RZ Business" },
      { name: "description", content: "Commandez vos œufs frais RZ Business : livraison, paiement Wave ou Orange Money et confirmation WhatsApp." },
      { property: "og:title", content: "Commander — RZ Business" },
      { property: "og:description", content: "Vente en gros & au détail • Commande rapide • Livraison partout au Sénégal et en Afrique" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Checkout,
});

const STEPS = ["Vos informations", "Livraison", "Paiement", "Confirmation WhatsApp"];

function Checkout() {
  const { lines, subtotal } = useCart();
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState({ nom: "", tel: "", adresse: "", ville: "" });
  const [zoneId, setZoneId] = useState<string>(ZONES[0]?.id ?? "dakar");
  const [pay, setPay] = useState<string>(PAYMENTS[0].label);
  const zone = ZONES.find((z) => z.id === zoneId) ?? ZONES[0]!;
  const shipping = zone.price ?? 0;
  const total = subtotal + shipping;
  const infoOk = info.nom.trim() && info.tel.trim() && info.adresse.trim() && info.ville.trim();

  const message = [
    "Bonjour RZ Business 👋, je souhaite passer une commande.",
    "",
    `Nom : ${info.nom}`,
    `Téléphone : ${info.tel}`,
    `Adresse : ${info.adresse}`,
    `Ville : ${info.ville}`,
    `Zone : ${zone.label}`,
    "",
    "Produits :",
    ...lines.map((l) => `• ${l.product.name} (œufs ${l.color.toLowerCase()}) x${l.qty} = ${formatFCFA(l.qty * l.product.price)}`),
    "",
    `Sous-total : ${formatFCFA(subtotal)}`,
    `Livraison : ${zone.price === null ? "sur devis" : formatFCFA(shipping)}`,
    `Total : ${formatFCFA(total)}${zone.price === null ? " + livraison" : ""}`,
    `Mode de paiement : ${pay} (${SITE.phoneDisplay})`,
  ].join("\n");

  if (lines.length === 0) {
    return (
      <div className="container-rz min-h-screen pb-24 pt-32 text-center">
        <h1 className="text-5xl font-semibold">Commander</h1>
        <p className="mt-4 text-muted-foreground">Votre panier est vide. Ajoutez des produits pour commencer.</p>
        <a href="/#produits" className="btn-gold mt-8">Découvrir nos produits</a>
      </div>
    );
  }

  return (
    <div className="container-rz min-h-screen pb-24 pt-32">
      <p className="eyebrow">Commande</p>
      <h1 className="mt-3 text-5xl font-semibold md:text-6xl">Finaliser ma commande</h1>

      <ol className="mt-10 grid grid-cols-4 gap-2">
        {STEPS.map((s, k) => (
          <li key={s}>
            <div className={cn("h-1 rounded-full transition", k <= step ? "bg-gold" : "bg-border")} />
            <p className={cn("mt-2 hidden text-xs font-semibold sm:block", k <= step ? "text-foreground" : "text-muted-foreground")}>{k + 1}. {s}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
          <h2 className="text-3xl font-semibold">Étape {step + 1} — {STEPS[step]}</h2>

          {step === 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {([["nom", "Nom"], ["tel", "Téléphone"], ["adresse", "Adresse"], ["ville", "Ville"]] as const).map(([k, label]) => (
                <label key={k} className={cn("grid gap-2 text-sm font-medium", k === "adresse" && "sm:col-span-2")}>
                  {label}
                  <input className="field" value={info[k]} type={k === "tel" ? "tel" : "text"} maxLength={120} onChange={(e) => setInfo({ ...info, [k]: e.target.value })} />
                </label>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="mt-8 grid gap-3">
              {ZONES.map((z) => (
                <button key={z.id} onClick={() => setZoneId(z.id)} className={cn("flex items-center justify-between gap-4 rounded-2xl border p-5 text-left transition", zoneId === z.id ? "border-primary bg-accent" : "border-border hover:border-primary/50")}>
                  <span><span className="block font-semibold">{z.label}</span><span className="text-xs text-muted-foreground">{z.note}</span></span>
                  <span className="font-bold text-primary-deep">{z.price === null ? "Sur devis" : formatFCFA(z.price)}</span>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PAYMENTS.map((p) => (
                <button key={p.id} onClick={() => setPay(p.label)} className={cn("rounded-2xl border p-6 text-left transition", pay === p.label ? "border-primary bg-accent" : "border-border hover:border-primary/50")}>
                  <span className={cn("grid h-12 w-12 place-items-center rounded-xl font-bold text-ink-foreground", p.id === "wave" ? "bg-wave" : "bg-orange-money")}>{p.label[0]}</span>
                  <p className="font-display mt-4 text-2xl font-semibold">{p.label}</p>
                  <p className="text-sm text-muted-foreground">Numéro : {SITE.phoneDisplay}</p>
                </button>
              ))}
              <p className="text-sm text-muted-foreground sm:col-span-2">Effectuez le paiement au {SITE.phoneDisplay}, puis confirmez votre commande sur WhatsApp à l'étape suivante.</p>
            </div>
          )}

          {step === 3 && (
            <div className="mt-8">
              <p className="text-sm text-muted-foreground">Voici le message qui sera envoyé à RZ Business sur WhatsApp :</p>
              <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-cream p-5 font-sans text-sm leading-relaxed">{message}</pre>
              <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn-whatsapp mt-6 w-full sm:w-auto"><MessageCircle className="h-4 w-4" /> Confirmer sur WhatsApp</a>
            </div>
          )}

          <div className="mt-10 flex justify-between gap-3">
            {step > 0 ? <button onClick={() => setStep(step - 1)} className="btn-outline">Retour</button> : <Link to="/panier" className="btn-outline">Panier</Link>}
            {step < 3 && (
              <button disabled={step === 0 && !infoOk} onClick={() => setStep(step + 1)} className="btn-gold">
                Continuer <Check className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-3xl bg-ink p-8 text-ink-foreground lg:sticky lg:top-28">
          <p className="eyebrow !text-primary">Récapitulatif</p>
          <ul className="mt-5 grid gap-3 text-sm">
            {lines.map((l) => (
              <li key={l.key} className="flex justify-between gap-3"><span>{l.product.name} <span className="text-ink-foreground/50">({l.color.toLowerCase()}) ×{l.qty}</span></span><span>{formatFCFA(l.qty * l.product.price)}</span></li>
            ))}
          </ul>
          <div className="my-6 h-px bg-ink-foreground/15" />
          <div className="flex justify-between text-sm"><span>Sous-total</span><span>{formatFCFA(subtotal)}</span></div>
          <div className="mt-2 flex justify-between text-sm"><span>Livraison</span><span>{zone.price === null ? "Sur devis" : formatFCFA(shipping)}</span></div>
          <div className="mt-6 flex items-end justify-between"><span className="font-semibold">TOTAL</span><span className="font-display text-3xl font-bold text-gold">{formatFCFA(total)}</span></div>
        </aside>
      </div>
    </div>
  );
}
