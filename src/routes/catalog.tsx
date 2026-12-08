import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { useProducts } from "@/lib/store";
import { CATEGORY_LABELS, FAMILIES, type Category } from "@/lib/types";

interface CatalogSearch { category?: string; family?: string; q?: string; price?: string }

export const Route = createFileRoute("/catalog")({
  validateSearch: (s: Record<string, unknown>): CatalogSearch => {
    const out: CatalogSearch = {};
    for (const k of ["category", "family", "q", "price"] as const) {
      const v = s[k];
      if (typeof v === "string" && v) out[k] = v;
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Каталог ароматів — NOIR PARFUM" },
      { name: "description", content: "Жіночі, чоловічі та унісекс нішеві аромати. Фільтр за ольфакторною родиною, ціною та нотами." },
      { property: "og:title", content: "Каталог ароматів — NOIR PARFUM" },
      { property: "og:description", content: "Нішеві аромати з доставкою по Україні." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalog,
});

const PRICES = [
  { id: "", label: "Будь-яка ціна", min: 0, max: Infinity },
  { id: "to900", label: "до 900 ₴", min: 0, max: 900 },
  { id: "900-1100", label: "900–1100 ₴", min: 900, max: 1100 },
  { id: "from1100", label: "від 1100 ₴", min: 1100, max: Infinity },
];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`h-10 shrink-0 rounded-full border px-4 text-xs uppercase tracking-[0.14em] transition-colors ${active ? "border-gold bg-gold-soft text-gold" : "border-border text-muted-foreground hover:border-gold/50"}`}>
      {children}
    </button>
  );
}

function Catalog() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<CatalogSearch>) =>
    navigate({ to: ".", search: (prev) => { const n = { ...prev, ...patch }; (Object.keys(n) as (keyof CatalogSearch)[]).forEach((k) => { if (!n[k]) delete n[k]; }); return n; }, replace: true });

  const products = useProducts();
  const price = PRICES.find((p) => p.id === (search.price ?? "")) ?? PRICES[0]!;
  const q = (search.q ?? "").toLowerCase().trim();
  const list = products.filter((p) => {
    const min = Math.min(...p.volumes.map((v) => v.price));
    if (search.category && p.category !== search.category) return false;
    if (search.family && p.family !== search.family) return false;
    if (min < price.min || min > price.max) return false;
    if (q && ![p.name, p.brandRef, p.short, p.notes.top, p.notes.heart, p.notes.base].join(" ").toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow">Каталог</p>
      <h1 className="mt-3 text-5xl md:text-7xl">Колекція <em className="text-gold">ароматів</em></h1>

      <div className="mt-10 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search.q ?? ""} onChange={(e) => set({ q: e.target.value })} placeholder="Пошук за назвою чи нотами: ваніль, уд, Xerjoff…" className="h-12 w-full rounded-sm border border-input bg-card pl-11 pr-4 text-sm outline-hidden focus:border-gold" aria-label="Пошук" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Chip active={!search.category} onClick={() => set({ category: "" })}>Усі аромати</Chip>
          {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
            <Chip key={c} active={search.category === c} onClick={() => set({ category: c })}>{CATEGORY_LABELS[c]}</Chip>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <Chip active={!search.family} onClick={() => set({ family: "" })}>Усі родини</Chip>
          {FAMILIES.map((f) => <Chip key={f} active={search.family === f} onClick={() => set({ family: f })}>{f}</Chip>)}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {PRICES.map((p) => <Chip key={p.id} active={price.id === p.id} onClick={() => set({ price: p.id })}>{p.label}</Chip>)}
        </div>
      </div>

      <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">Знайдено: {list.length}</p>
      {list.length === 0 ? (
        <div className="mt-8 rounded-sm border border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl">Нічого не знайдено</p>
          <p className="mt-2 text-sm text-muted-foreground">Спробуйте змінити фільтри.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
