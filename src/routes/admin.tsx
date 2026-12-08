import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { LogOut, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Logo } from "@/components/shop/Logo";
import { Field, inputCls } from "@/components/shop/fields";
import { ADMIN_SESSION_KEY, ordersStore, productsStore, settingsStore, useOrders, useProducts, useSettings } from "@/lib/store";
import { CATEGORY_LABELS, FAMILIES, ORDER_STATUS_LABELS, STATUS_LABELS, formatUAH, type Category, type OrderStatus, type Product, type ProductStatus, type StoreSettings } from "@/lib/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Адмін-панель — NOIR PARFUM" },
      { name: "description", content: "Керування магазином NOIR PARFUM." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Адмін-панель — NOIR PARFUM" },
      { property: "og:description", content: "Керування магазином." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

const btnGold = "inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-primary px-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground hover:opacity-90";
const btnLine = "inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border px-5 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:border-gold hover:text-gold";

function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  useEffect(() => { setAuthed(sessionStorage.getItem(ADMIN_SESSION_KEY) === "1"); }, []);
  if (authed === null) return <div className="min-h-screen" />;
  if (!authed) return <Login onOk={() => { sessionStorage.setItem(ADMIN_SESSION_KEY, "1"); setAuthed(true); }} />;
  return <Panel onLogout={() => { sessionStorage.removeItem(ADMIN_SESSION_KEY); setAuthed(false); }} />;
}

function Login({ onOk }: { onOk: () => void }) {
  const s = useSettings();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <form onSubmit={(e) => { e.preventDefault(); if (email.trim().toLowerCase() === s.adminEmail.toLowerCase() && pw === s.adminPassword) onOk(); else setErr("Невірний email або пароль"); }} className="w-full max-w-sm rounded-sm border border-border bg-card p-8">
        <Logo />
        <h1 className="mt-8 text-3xl">Вхід в адмін-панель</h1>
        <div className="mt-6 space-y-4">
          <Field label="Email"><input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></Field>
          <Field label="Пароль" error={err}><input className={inputCls} type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" /></Field>
          <button type="submit" className={`${btnGold} w-full`}>Увійти</button>
        </div>
      </form>
    </div>
  );
}

type Tab = "products" | "orders" | "settings";

function Panel({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("products");
  const newCount = useOrders().filter((o) => o.status === "new").length;
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <Logo small />
          <div className="flex items-center gap-2">
            <Link to="/" className="hidden text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-gold sm:block">На сайт</Link>
            <button onClick={onLogout} aria-label="Вийти" className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground hover:text-gold"><LogOut className="size-4" /></button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 md:px-8">
          {([["products", "Товари"], ["orders", `Замовлення та заявки${newCount ? ` (${newCount})` : ""}`], ["settings", "Налаштування магазину"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`shrink-0 border-b-2 px-4 py-3 text-xs uppercase tracking-[0.16em] ${tab === k ? "border-gold text-gold" : "border-transparent text-muted-foreground"}`}>{l}</button>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {tab === "products" ? <ProductsTab /> : tab === "orders" ? <OrdersTab /> : <SettingsTab />}
      </main>
    </div>
  );
}

const emptyProduct = (): Product => ({
  id: "", name: "", brandRef: "Аналог ", category: "women", family: FAMILIES[0] ?? "", volumes: [{ ml: 50, price: 890 }],
  short: "", description: "", notes: { top: "", heart: "", base: "" }, image: "", status: "in_stock", createdAt: "",
});

function ProductsTab() {
  const products = useProducts();
  const [edit, setEdit] = useState<Product | null>(null);
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-3xl">Товари <span className="text-lg text-muted-foreground">({products.length})</span></h2>
        <button onClick={() => setEdit(emptyProduct())} className={btnGold}><Plus className="size-4" /> Додати</button>
      </div>
      <ul className="mt-6 divide-y divide-border rounded-sm border border-border bg-card">
        {products.map((p) => (
          <li key={p.id} className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 p-4">
            {p.image ? <img src={p.image} alt="" className="size-14 rounded-sm object-cover" /> : <div className="size-14 rounded-sm bg-muted" />}
            <div className="min-w-0">
              <p className="truncate font-serif text-xl">{p.name}</p>
              <p className="truncate text-xs text-muted-foreground">{p.brandRef} · {CATEGORY_LABELS[p.category]} · {p.volumes.map((v) => `${v.ml} мл — ${formatUAH(v.price)}`).join(", ")}</p>
              <p className={`mt-1 text-[0.65rem] uppercase tracking-[0.16em] ${p.status === "out_of_stock" ? "text-destructive" : "text-gold"}`}>{STATUS_LABELS[p.status]}</p>
            </div>
            <div className="flex gap-1">
              <button aria-label={`Редагувати ${p.name}`} onClick={() => setEdit(p)} className="grid size-10 place-items-center rounded-full border border-border hover:text-gold"><Pencil className="size-4" /></button>
              <button aria-label={`Видалити ${p.name}`} onClick={() => { if (confirm(`Видалити «${p.name}»?`)) { productsStore.set((l) => l.filter((x) => x.id !== p.id)); toast.success("Видалено"); } }} className="grid size-10 place-items-center rounded-full border border-border hover:text-destructive"><Trash2 className="size-4" /></button>
            </div>
          </li>
        ))}
      </ul>
      {edit && <ProductForm initial={edit} onClose={() => setEdit(null)} />}
    </>
  );
}

function ProductForm({ initial, onClose }: { initial: Product; onClose: () => void }) {
  const [p, setP] = useState<Product>(initial);
  const [err, setErr] = useState("");
  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP({ ...p, [k]: v });

  const onFile = (f: File | undefined) => {
    if (!f) return;
    if (f.size > 2_000_000) { setErr("Фото має бути до 2 МБ"); return; }
    const r = new FileReader();
    r.onload = () => set("image", String(r.result));
    r.readAsDataURL(f);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!p.name.trim() || !p.brandRef.trim()) return setErr("Заповніть назву та бренд-орієнтир");
    const vols = p.volumes.filter((v) => v.ml > 0 && v.price > 0);
    if (!vols.length) return setErr("Вкажіть хоча б один об'єм і ціну");
    const item: Product = { ...p, volumes: vols, id: p.id || `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`, createdAt: p.createdAt || new Date().toISOString() };
    try {
      productsStore.set((l) => (p.id ? l.map((x) => (x.id === p.id ? item : x)) : [item, ...l]));
      toast.success("Збережено");
      onClose();
    } catch (er) { setErr(er instanceof Error ? er.message : "Помилка збереження"); }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto border-border bg-card sm:rounded-sm">
        <DialogTitle className="font-serif text-3xl font-normal">{p.id ? "Редагувати аромат" : "Новий аромат"}</DialogTitle>
        <DialogDescription className="sr-only">Поля товару</DialogDescription>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <Field label="Назва"><input className={inputCls} value={p.name} onChange={(e) => set("name", e.target.value)} /></Field>
          <Field label="Бренд-орієнтир"><input className={inputCls} value={p.brandRef} onChange={(e) => set("brandRef", e.target.value)} placeholder="Аналог Xerjoff" /></Field>
          <Field label="Категорія">
            <select className={inputCls} value={p.category} onChange={(e) => set("category", e.target.value as Category)}>
              {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
            </select>
          </Field>
          <Field label="Ольфакторна родина">
            <select className={inputCls} value={p.family} onChange={(e) => set("family", e.target.value)}>
              {FAMILIES.map((f) => <option key={f}>{f}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">Об'єм (мл) і ціна (грн)</span>
            {p.volumes.map((v, i) => (
              <div key={i} className="mb-2 grid grid-cols-[1fr_1fr_auto] gap-2">
                <input aria-label="Об'єм, мл" type="number" className={inputCls} value={v.ml} onChange={(e) => set("volumes", p.volumes.map((x, j) => (j === i ? { ...x, ml: Number(e.target.value) } : x)))} />
                <input aria-label="Ціна, грн" type="number" className={inputCls} value={v.price} onChange={(e) => set("volumes", p.volumes.map((x, j) => (j === i ? { ...x, price: Number(e.target.value) } : x)))} />
                <button type="button" aria-label="Прибрати об'єм" disabled={p.volumes.length === 1} onClick={() => set("volumes", p.volumes.filter((_, j) => j !== i))} className="grid size-11 place-items-center rounded-sm border border-border disabled:opacity-30"><Trash2 className="size-4" /></button>
              </div>
            ))}
            <button type="button" onClick={() => set("volumes", [...p.volumes, { ml: 100, price: 0 }])} className="text-xs uppercase tracking-[0.16em] text-gold">+ Додати об'єм</button>
          </div>
          <div className="sm:col-span-2"><Field label="Короткий опис"><input className={inputCls} value={p.short} onChange={(e) => set("short", e.target.value)} /></Field></div>
          <div className="sm:col-span-2"><Field label="Детальний опис"><textarea className={`${inputCls} h-24 py-2`} value={p.description} onChange={(e) => set("description", e.target.value)} /></Field></div>
          <Field label="Верхні ноти"><input className={inputCls} value={p.notes.top} onChange={(e) => set("notes", { ...p.notes, top: e.target.value })} /></Field>
          <Field label="Ноти серця"><input className={inputCls} value={p.notes.heart} onChange={(e) => set("notes", { ...p.notes, heart: e.target.value })} /></Field>
          <Field label="Ноти бази"><input className={inputCls} value={p.notes.base} onChange={(e) => set("notes", { ...p.notes, base: e.target.value })} /></Field>
          <Field label="Статус">
            <select className={inputCls} value={p.status} onChange={(e) => set("status", e.target.value as ProductStatus)}>
              {(Object.keys(STATUS_LABELS) as ProductStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">Фото товару</span>
            <div className="flex items-center gap-4">
              {p.image ? <img src={p.image} alt="Прев'ю" className="size-24 rounded-sm object-cover" /> : <div className="size-24 rounded-sm bg-muted" />}
              <label className={`${btnLine} cursor-pointer`}><Upload className="size-4" /> Завантажити<input type="file" accept="image/*" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} /></label>
            </div>
          </div>
          {err && <p className="text-sm text-destructive sm:col-span-2">{err}</p>}
          <div className="flex justify-end gap-2 sm:col-span-2">
            <button type="button" onClick={onClose} className={btnLine}>Скасувати</button>
            <button type="submit" className={btnGold}>Зберегти</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function OrdersTab() {
  const orders = useOrders();
  const setStatus = (id: string, status: OrderStatus) => ordersStore.set((l) => l.map((o) => (o.id === id ? { ...o, status } : o)));
  if (!orders.length) return <div className="rounded-sm border border-border bg-card p-12 text-center text-muted-foreground">Поки що немає замовлень і заявок.</div>;
  return (
    <ul className="space-y-4">
      {orders.map((o) => (
        <li key={o.id} className="rounded-sm border border-border bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">{o.type === "cart" ? "Замовлення" : "Заявка на дзвінок"} · {o.number}</p>
              <p className="mt-1 font-serif text-2xl">{o.name}</p>
              <a href={`tel:${o.phone.replace(/[^\d+]/g, "")}`} className="text-sm text-foreground hover:text-gold">{o.phone}</a>
              <p className="text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleString("uk-UA")}</p>
            </div>
            <select aria-label="Статус замовлення" value={o.status} onChange={(e) => setStatus(o.id, e.target.value as OrderStatus)} className={`${inputCls} w-44`}>
              {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((s) => <option key={s} value={s}>{ORDER_STATUS_LABELS[s]}</option>)}
            </select>
          </div>
          {o.items && (
            <ul className="mt-4 space-y-1 border-t border-border pt-4 text-sm">
              {o.items.map((i) => <li key={`${i.productId}-${i.ml}`} className="flex justify-between gap-3"><span>{i.name} · {i.ml} мл × {i.qty}</span><span className="text-muted-foreground">{formatUAH(i.price * i.qty)}</span></li>)}
              <li className="flex justify-between pt-2 font-medium"><span>Разом</span><span className="text-gold">{formatUAH(o.total ?? 0)}</span></li>
            </ul>
          )}
          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            {o.city && <p>Нова пошта: {o.city}, {o.branch}</p>}
            {o.payment && <p>Оплата: {o.payment === "cod" ? "при отриманні" : "переказ за реквізитами"}</p>}
            {o.wish && <p>Побажання: {o.wish}</p>}
            {o.comment && <p>Коментар: {o.comment}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function SettingsTab() {
  const current = useSettings();
  const [s, setS] = useState<StoreSettings>(current);
  useEffect(() => setS(current), [current]);
  const f = (k: keyof StoreSettings, label: string, area = false, type = "text") => (
    <Field label={label}>{area ? <textarea className={`${inputCls} h-24 py-2`} value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} /> : <input type={type} className={inputCls} value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} />}</Field>
  );
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (s.adminPassword.length < 6) return toast.error("Пароль має бути не коротше 6 символів"); settingsStore.set(s); toast.success("Налаштування збережено"); }} className="max-w-2xl space-y-4">
      <h2 className="text-3xl">Налаштування магазину</h2>
      <div className="grid gap-4 sm:grid-cols-2">{f("phone", "Телефон")}{f("city", "Місто")}{f("address", "Адреса / локація")}{f("hours", "Графік роботи")}</div>
      {f("delivery", "Доставка", true)}
      {f("payment", "Умови оплати", true)}
      {f("requisites", "Реквізити для переказу", true)}
      <h3 className="pt-4 text-2xl">Доступ до адмін-панелі</h3>
      <div className="grid gap-4 sm:grid-cols-2">{f("adminEmail", "Email", false, "email")}{f("adminPassword", "Пароль", false, "password")}</div>
      <button type="submit" className={btnGold}>Зберегти</button>
    </form>
  );
}
