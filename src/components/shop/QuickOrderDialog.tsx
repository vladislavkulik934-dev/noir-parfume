import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { createOrder, ui, useUI } from "@/lib/store";
import { Field, inputCls } from "./fields";

const schema = z.object({
  name: z.string().trim().min(2, "Вкажіть ім'я").max(100),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{10,18}$/, "Вкажіть коректний номер телефону"),
  wish: z.string().trim().max(500),
});

export function QuickOrderDialog() {
  const { quickOpen } = useUI();
  const [form, setForm] = useState({ name: "", phone: "", wish: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [num, setNum] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { const k = String(i.path[0]); errs[k] ??= i.message; });
      return setErrors(errs);
    }
    setErrors({});
    setNum(createOrder({ type: "callback", ...r.data }).number);
    setForm({ name: "", phone: "", wish: "" });
  };

  return (
    <Dialog open={quickOpen} onOpenChange={(o) => { ui.setQuick(o); if (!o) setNum(""); }}>
      <DialogContent className="max-w-md border-border bg-card sm:rounded-sm">
        <p className="eyebrow">Підбір аромату в 1 клік</p>
        <DialogTitle className="font-serif text-3xl font-normal">Швидке замовлення</DialogTitle>
        <DialogDescription className="text-sm text-muted-foreground">Залиште контакти — ми передзвонимо, допоможемо з вибором і оформимо замовлення.</DialogDescription>
        {num ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto size-12 text-gold" strokeWidth={1} />
            <p className="mt-3 text-sm text-muted-foreground">Заявку <span className="text-gold">{num}</span> прийнято. Ми скоро зателефонуємо!</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-2 space-y-4" noValidate>
            <Field label="Ім'я" error={errors["name"]}><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Телефон" error={errors["phone"]}><input className={inputCls} type="tel" placeholder="+380" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
            <Field label="Улюблені ноти або бажаний аромат"><textarea className={`${inputCls} h-20 py-2`} value={form.wish} onChange={(e) => setForm({ ...form, wish: e.target.value })} placeholder="Наприклад: ваніль, деревні ноти, щось схоже на Baccarat Rouge" /></Field>
            <button type="submit" className="h-12 w-full rounded-sm bg-primary text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90">Замовити дзвінок</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
