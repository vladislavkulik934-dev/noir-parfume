import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ui, useProducts, useUI } from "@/lib/store";
import { CATEGORY_LABELS, formatUAH } from "@/lib/types";
import { addToCart } from "./ProductCard";

export function ProductDialog() {
  const { product: id } = useUI();
  const p = useProducts().find((x) => x.id === id);
  const [ml, setMl] = useState(0);
  useEffect(() => { setMl(p?.volumes[0]?.ml ?? 0); }, [p?.id]);
  const v = p?.volumes.find((x) => x.ml === ml) ?? p?.volumes[0];
  const unavailable = p?.status === "out_of_stock";

  return (
    <Dialog open={!!p} onOpenChange={(o) => !o && ui.showProduct(null)}>
      <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-border bg-card p-0 sm:rounded-sm">
        {p && (
          <div className="grid md:grid-cols-2">
            <img src={p.image} alt={`Флакон ${p.name}`} className="aspect-square w-full object-cover" />
            <div className="p-6 md:p-8">
              <p className="eyebrow">{p.brandRef}</p>
              <DialogTitle className="mt-2 font-serif text-4xl font-normal">{p.name}</DialogTitle>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{CATEGORY_LABELS[p.category]} · {p.family}</p>
              <DialogDescription className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.description}</DialogDescription>
              <dl className="mt-6 space-y-3 border-y border-border py-5 text-sm">
                {([["Верхні ноти", p.notes.top], ["Ноти серця", p.notes.heart], ["Ноти бази", p.notes.base]] as const).map(([k, val]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-3">
                    <dt className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">{k}</dt>
                    <dd className="text-foreground">{val}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Об'єм</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.volumes.map((x) => (
                  <button key={x.ml} onClick={() => setMl(x.ml)} className={`h-10 rounded-sm border px-4 text-sm transition-colors ${x.ml === v?.ml ? "border-gold bg-gold-soft text-gold" : "border-border text-muted-foreground hover:border-gold/50"}`}>
                    {x.ml} мл
                  </button>
                ))}
              </div>
              <p className="mt-6 text-3xl text-foreground">{v ? formatUAH(v.price) : ""}</p>
              <button disabled={unavailable || !v} onClick={() => { if (v) { addToCart(p, v.ml, true); ui.showProduct(null); } }} className="mt-5 h-12 w-full rounded-sm bg-primary text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90 disabled:opacity-40">
                {unavailable ? "Немає в наявності" : "Додати в кошик"}
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
