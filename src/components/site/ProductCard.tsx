import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { EGG_COLORS, formatFCFA, type Product } from "@/config/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const colors = p.colors ?? EGG_COLORS;
  const [color, setColor] = useState<string>(colors[0] ?? "Rouges");
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-float">
      <div className="relative aspect-square overflow-hidden bg-cream">
        <img src={p.image} alt={`${p.name} — œufs frais RZ Business`} loading="lazy" width={912} height={912} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {p.badge && <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">{p.badge}</span>}
        <span className="absolute bottom-4 right-4 rounded-full bg-card/90 px-3 py-1 text-xs font-medium backdrop-blur">{p.quantity}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold leading-tight">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <div className="mt-4 flex gap-2" role="radiogroup" aria-label="Couleur des œufs">
          {colors.map((c) => (
            <button
              key={c}
              role="radio"
              aria-checked={color === c}
              onClick={() => setColor(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                color === c ? "border-primary bg-accent text-foreground" : "border-border text-muted-foreground hover:border-primary/60",
              )}
            >
              Œufs {c.toLowerCase()}
            </button>
          ))}
        </div>
        <p className="font-display mt-5 text-3xl font-bold text-primary-deep">{formatFCFA(p.price)}</p>
        <div className="mt-5 flex items-center gap-3">
          <div className="flex items-center rounded-full border border-border">
            <button aria-label="Diminuer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-10 place-items-center hover:text-primary-deep"><Minus className="h-4 w-4" /></button>
            <span className="w-6 text-center text-sm font-semibold">{qty}</span>
            <button aria-label="Augmenter" onClick={() => setQty((q) => q + 1)} className="grid h-11 w-10 place-items-center hover:text-primary-deep"><Plus className="h-4 w-4" /></button>
          </div>
          <button onClick={() => { add(p.id, color, qty); setQty(1); }} className="btn-gold flex-1 !px-4">
            <ShoppingBag className="h-4 w-4" /> Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}
