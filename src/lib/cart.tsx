import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PRODUCTS, type Product } from "@/config/site";

type Line = { key: string; id: string; color: string; qty: number };
type CartCtx = {
  lines: (Line & { product: Product })[];
  count: number;
  subtotal: number;
  bump: number;
  add: (id: string, color: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "rz-cart-v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setRaw(JSON.parse(s));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(raw));
  }, [raw, ready]);

  const value = useMemo<CartCtx>(() => {
    const lines = raw
      .map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.id)! }))
      .filter((l) => l.product);
    return {
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal: lines.reduce((a, l) => a + l.qty * l.product.price, 0),
      bump,
      add: (id, color, qty = 1) => {
        const key = `${id}__${color}`;
        setRaw((r) => {
          const ex = r.find((l) => l.key === key);
          return ex ? r.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l)) : [...r, { key, id, color, qty }];
        });
        setBump((b) => b + 1);
        toast.success("✓ Produit ajouté au panier", {
          description: `${PRODUCTS.find((p) => p.id === id)?.name} — œufs ${color.toLowerCase()}`,
        });
      },
      setQty: (key, qty) =>
        setRaw((r) => (qty <= 0 ? r.filter((l) => l.key !== key) : r.map((l) => (l.key === key ? { ...l, qty } : l)))),
      remove: (key) => setRaw((r) => r.filter((l) => l.key !== key)),
      clear: () => setRaw([]),
    };
  }, [raw, bump]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used in CartProvider");
  return c;
}
