import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { formatUAH, STATUS_LABELS } from "@/lib/types";
import { cart, ui } from "@/lib/store";

export function addToCart(p: Product, ml: number, open = false) {
  cart.add(p, ml);
  toast.success(`«${p.name}» додано в кошик`);
  if (open) ui.openCart();
}

export function ProductCard({ p }: { p: Product }) {
  const v = p.volumes[0];
  const unavailable = p.status === "out_of_stock";
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-gold/50">
      <button onClick={() => ui.showProduct(p.id)} className="relative block aspect-square overflow-hidden bg-background" aria-label={`Детальніше про ${p.name}`}>
        {p.image ? <img src={p.image} alt={`Флакон ${p.name}`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <span className="grid size-full place-items-center text-xs uppercase tracking-[0.2em] text-muted-foreground">Фото незабаром</span>}
        {p.status !== "in_stock" && (
          <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] ${p.status === "new" ? "bg-primary text-primary-foreground" : "bg-background/80 text-muted-foreground"}`}>
            {STATUS_LABELS[p.status]}
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{p.brandRef}</p>
        <button onClick={() => ui.showProduct(p.id)} className="mt-2 text-left font-serif text-3xl leading-tight text-foreground hover:text-gold">{p.name}</button>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.short}</p>
        <p className="mt-3 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{p.family} · {v?.ml ?? 0} мл</p>
        <div className="mt-auto pt-5">
          <p className="text-xl font-medium text-foreground">{v ? formatUAH(v.price) : ""}{p.volumes.length > 1 && <span className="ml-2 text-xs text-muted-foreground">від</span>}</p>
          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
            <button disabled={unavailable || !v} onClick={() => v && addToCart(p, v.ml)} className="h-11 rounded-sm border border-gold text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40">
              {unavailable ? "Немає в наявності" : "Додати в кошик"}
            </button>
            <button disabled={unavailable || !v} onClick={() => v && addToCart(p, v.ml, true)} className="h-11 rounded-sm bg-primary px-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40">
              Замовити
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
