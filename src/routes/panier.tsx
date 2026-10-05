import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatFCFA } from "@/config/site";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/panier")({
  head: () => ({
    meta: [
      { title: "Votre panier — RZ Business" },
      { name: "description", content: "Consultez votre panier RZ Business et finalisez votre commande d'œufs frais." },
      { property: "og:title", content: "Votre panier — RZ Business" },
      { property: "og:description", content: "Vente en gros & au détail • Commande rapide • Livraison partout au Sénégal et en Afrique" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, subtotal, setQty, remove } = useCart();
  return (
    <div className="container-rz min-h-screen pb-24 pt-32">
      <p className="eyebrow">Panier</p>
      <h1 className="mt-3 text-5xl font-semibold md:text-6xl">Votre panier</h1>
      {lines.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-border bg-cream p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-primary-deep" />
          <p className="mt-4 text-lg">Votre panier est vide.</p>
          <a href="/#produits" className="btn-gold mt-6">Découvrir nos produits</a>
        </div>
      ) : (
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
            {lines.map((l) => (
              <li key={l.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <img src={l.product.image} alt={l.product.name} className="h-24 w-24 rounded-2xl object-cover" loading="lazy" />
                <div className="flex-1">
                  <p className="font-display text-2xl font-semibold">{l.product.name}</p>
                  <p className="text-sm text-muted-foreground">Œufs {l.color.toLowerCase()} • {formatFCFA(l.product.price)}</p>
                </div>
                <div className="flex items-center rounded-full border border-border">
                  <button aria-label="Diminuer" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-10 w-10 place-items-center"><Minus className="h-4 w-4" /></button>
                  <span className="w-8 text-center font-semibold">{l.qty}</span>
                  <button aria-label="Augmenter" onClick={() => setQty(l.key, l.qty + 1)} className="grid h-10 w-10 place-items-center"><Plus className="h-4 w-4" /></button>
                </div>
                <p className="w-32 font-bold text-primary-deep sm:text-right">{formatFCFA(l.qty * l.product.price)}</p>
                <button onClick={() => remove(l.key)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /> Supprimer</button>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-3xl bg-ink p-8 text-ink-foreground lg:sticky lg:top-28">
            <div className="flex justify-between text-sm"><span>Sous-total</span><span>{formatFCFA(subtotal)}</span></div>
            <div className="mt-3 flex justify-between text-sm text-ink-foreground/60"><span>Livraison</span><span>Calculée à l'étape suivante</span></div>
            <div className="my-6 h-px bg-ink-foreground/15" />
            <div className="flex items-end justify-between"><span className="font-semibold">TOTAL</span><span className="font-display text-3xl font-bold text-gold">{formatFCFA(subtotal)}</span></div>
            <Link to="/commande" className="btn-gold mt-8 w-full">Passer la commande</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
