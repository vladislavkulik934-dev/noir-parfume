import { useState } from "react";
import { z } from "zod";
import { Minus, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { cart, createOrder, ui, useCart, useSettings, useUI } from "@/lib/store";
import { cartTotal } from "@/lib/cart-math";
import { formatUAH, telHref } from "@/lib/types";
import { Field, inputCls } from "./fields";

const schema = z.object({
  name: z.string().trim().min(2, "Вкажіть ім'я та прізвище").max(100),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{10,18}$/, "Вкажіть коректний номер телефону"),
  city: z.string().trim().min(2, "Вкажіть місто").max(80),
  branch: z.string().trim().min(1, "Вкажіть відділення або поштомат").max(120),
  payment: z.enum(["cod", "transfer"]),
  comment: z.string().trim().max(500),
});

export function CartDrawer() {
  const { cartOpen } = useUI();
  const lines = useCart();
  const s = useSettings();
  const total = cartTotal(lines);
  const [step, setStep] = useState<"cart" | "form" | "done">("cart");
  const [num, setNum] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", city: "", branch: "", payment: "cod" as "cod" | "transfer", comment: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const upd = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { const k = String(i.path[0]); errs[k] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const o = createOrder({
      type: "cart", ...r.data, total,
      items: lines.map((l) => ({ productId: l.productId, name: l.name, ml: l.ml, price: l.price, qty: l.qty, image: l.image })),
    });
    cart.clear();
    setNum(o.number);
    setStep("done");
  };

  const close = (o: boolean) => { ui.setCart(o); if (!o && step === "done") { setStep("cart"); setForm({ ...form, comment: "" }); } };

  return (
    <Sheet open={cartOpen} onOpenChange={close}>
      <SheetContent className="flex w-full flex-col gap-0 border-border bg-card p-0 sm:max-w-md">
        <div className="border-b border-border px-6 py-5">
          <SheetTitle className="font-serif text-3xl font-normal">{step === "form" ? "Оформлення" : step === "done" ? "Дякуємо!" : "Кошик"}</SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">{step === "cart" ? "Ваші обрані аромати" : step === "form" ? "Доставка Новою поштою по Україні" : "Замовлення прийнято"}</SheetDescription>
        </div>

        {step === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <CheckCircle2 className="size-14 text-gold" strokeWidth={1} />
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">Номер заявки</p>
            <p className="mt-1 font-serif text-4xl text-gold">{num}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Ми зателефонуємо вам найближчим часом, щоб підтвердити замовлення. Питання? <a className="text-foreground underline" href={telHref(s.phone)}>{s.phone}</a></p>
            <button onClick={() => close(false)} className="mt-8 h-12 w-full rounded-sm border border-gold text-xs uppercase tracking-[0.2em] text-gold">Продовжити покупки</button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-serif text-2xl">Кошик порожній</p>
            <p className="mt-2 text-sm text-muted-foreground">Оберіть аромат у каталозі.</p>
          </div>
        ) : step === "cart" ? (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.key} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-5">
                  <img src={l.image} alt={l.name} className="size-18 rounded-sm object-cover" />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-serif text-xl">{l.name}</p>
                        <p className="text-xs text-muted-foreground">{l.ml} мл · {formatUAH(l.price)}</p>
                      </div>
                      <button aria-label={`Видалити ${l.name}`} onClick={() => cart.setQty(l.key, 0)} className="shrink-0 text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-sm border border-border">
                        <button aria-label="Менше" onClick={() => cart.setQty(l.key, l.qty - 1)} className="grid size-8 place-items-center"><Minus className="size-3" /></button>
                        <span className="w-8 text-center text-sm">{l.qty}</span>
                        <button aria-label="Більше" onClick={() => cart.setQty(l.key, l.qty + 1)} className="grid size-8 place-items-center"><Plus className="size-3" /></button>
                      </div>
                      <p className="text-sm">{formatUAH(l.price * l.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border p-6">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Разом</span><span className="text-xl">{formatUAH(total)}</span></div>
              <button onClick={() => setStep("form")} className="mt-4 h-12 w-full rounded-sm bg-primary text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90">Оформити замовлення</button>
            </div>
          </>
        ) : (
          <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden" noValidate>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <Field label="Ім'я та прізвище" error={errors["name"]}><input className={inputCls} value={form.name} onChange={upd("name")} autoComplete="name" /></Field>
              <Field label="Номер телефону" error={errors["phone"]}><input className={inputCls} value={form.phone} onChange={upd("phone")} type="tel" placeholder="+380" autoComplete="tel" /></Field>
              <Field label="Місто / село" error={errors["city"]}><input className={inputCls} value={form.city} onChange={upd("city")} /></Field>
              <Field label="Відділення / поштомат Нової пошти" error={errors["branch"]}><input className={inputCls} value={form.branch} onChange={upd("branch")} placeholder="Відділення №12" /></Field>
              <fieldset>
                <legend className="mb-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">Спосіб оплати</legend>
                {([["cod", "Оплата при отриманні"], ["transfer", "Переказ за реквізитами"]] as const).map(([k, label]) => (
                  <label key={k} className={`mb-2 flex cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-sm ${form.payment === k ? "border-gold text-foreground" : "border-border text-muted-foreground"}`}>
                    <input type="radio" name="payment" checked={form.payment === k} onChange={() => setForm({ ...form, payment: k })} className="accent-primary" />
                    {label}
                  </label>
                ))}
              </fieldset>
              <Field label="Коментар до замовлення"><textarea className={`${inputCls} h-20 py-2`} value={form.comment} onChange={upd("comment")} placeholder="Наприклад: потрібна консультація щодо вибору" /></Field>
            </div>
            <div className="border-t border-border p-6">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">До сплати</span><span className="text-xl">{formatUAH(total)}</span></div>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
                <button type="button" onClick={() => setStep("cart")} className="h-12 rounded-sm border border-border px-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">Назад</button>
                <button type="submit" className="h-12 rounded-sm bg-primary text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90">Підтвердити</button>
              </div>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
