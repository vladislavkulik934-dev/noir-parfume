import { createFileRoute, Link } from "@tanstack/react-router";
import { Gem, Sparkles, MessageCircleHeart, PackageCheck, Truck, Eye, Phone, MapPin, CreditCard, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { ui, useProducts, useSettings } from "@/lib/store";
import { telHref } from "@/lib/types";
import heroImg from "@/assets/bottle-2.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOIR PARFUM — Мистецтво обирати свій аромат" },
      { name: "description", content: "Нішеві аромати, натхненні культовими парфумами. Аромати в наявності, персональний підбір і доставка Новою поштою по Україні." },
      { property: "og:title", content: "NOIR PARFUM — Мистецтво обирати свій аромат" },
      { property: "og:description", content: "Нішеві аромати з доставкою по Україні." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const PERKS = [
  { icon: PackageCheck, title: "Аромати в наявності", text: "Відправляємо в день замовлення" },
  { icon: Gem, title: "Композиції, натхненні культовими парфумами", text: "Знайомі шлейфи нішевих брендів" },
  { icon: MessageCircleHeart, title: "Допомога з вибором", text: "Підкажемо аромат під настрій і сезон" },
  { icon: Sparkles, title: "Зручне замовлення", text: "Кілька кліків або один дзвінок" },
];

function SectionHead({ eyebrow, title, italic }: { eyebrow: string; title: string; italic: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-[1.05] md:text-6xl">{title} <em className="text-gold">{italic}</em></h2>
    </div>
  );
}

function Home() {
  const products = useProducts();
  const s = useSettings();
  const latest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);

  return (
    <>
      <section id="about" className="relative overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 -z-10 opacity-40 md:opacity-60">
          <img src={heroImg.url} alt="" fetchPriority="high" className="size-full object-cover object-center md:ml-[35%] md:w-[65%]" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-28">
          <p className="eyebrow animate-fade-up">Про магазин</p>
          <h1 className="animate-fade-up mt-5 max-w-3xl text-5xl leading-[0.98] md:text-8xl" style={{ animationDelay: "0.1s" }}>
            Мистецтво обирати <em className="text-gold">свій аромат</em>
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg" style={{ animationDelay: "0.2s" }}>
            Колекція вишуканих ароматів, натхненних культовими парфумерними композиціями. Знайдіть шлейф, який розповість вашу історію.
          </p>
          <div className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
            <Link to="/catalog" className="inline-flex h-13 items-center justify-center rounded-sm bg-primary px-8 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground hover:opacity-90">Перейти до каталогу</Link>
            <button onClick={() => ui.setQuick(true)} className="inline-flex h-13 items-center justify-center rounded-sm border border-gold px-8 text-xs uppercase tracking-[0.22em] text-gold hover:bg-gold-soft">Підібрати аромат</button>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-3 md:mt-24 md:grid-cols-4 md:gap-4">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-sm border border-border bg-card/80 p-4 backdrop-blur md:p-6">
                <p.icon className="size-6 text-gold" strokeWidth={1.25} />
                <p className="mt-4 font-serif text-lg leading-tight md:text-xl">{p.title}</p>
                <p className="mt-2 hidden text-xs leading-relaxed text-muted-foreground sm:block">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="Новинки" title="Нещодавні" italic="надходження" />
          <Link to="/catalog" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold hover:gap-3 transition-all">Дивитися каталог <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <SectionHead eyebrow="Чому NOIR PARFUM" title="Магазин, у якому" italic="легко обрати" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Sparkles, t: "Аромати на будь-який смак", d: "Квіткові, деревні, амброві, цитрусові — від денних до вечірніх." },
              { icon: MessageCircleHeart, t: "Персональний підбір", d: "Розкажіть про улюблені ноти, і ми порадимо ідеальний варіант." },
              { icon: Truck, t: "Доставка по Україні", d: "Нова пошта: відділення, поштомат або кур'єр. Відправка щодня." },
              { icon: Eye, t: "Прозорість у деталях", d: "Повна піраміда нот, об'єм і ціна — без прихованих умов." },
            ].map((c) => (
              <div key={c.t} className="rounded-sm border border-border bg-card p-7">
                <div className="grid size-12 place-items-center rounded-full bg-gold-soft"><c.icon className="size-5 text-gold" strokeWidth={1.4} /></div>
                <h3 className="mt-6 text-2xl">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead eyebrow="Як замовити" title="Три кроки до" italic="вашого аромату" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="rounded-sm border border-border bg-card p-7">
            <p className="font-serif text-6xl text-gold/70">01</p>
            <h3 className="mt-6 text-2xl">Оберіть аромат у каталозі</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Фільтруйте за категорією, родиною та нотами.</p>
            <Link to="/catalog" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">До каталогу <ArrowRight className="size-4" /></Link>
          </div>
          <div className="rounded-sm border border-border bg-card p-7">
            <p className="font-serif text-6xl text-gold/70">02</p>
            <h3 className="mt-6 text-2xl">Додайте в кошик і оформіть замовлення</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Вкажіть місто та відділення Нової пошти і спосіб оплати.</p>
          </div>
          <div className="rounded-sm border border-gold/40 bg-card p-7">
            <p className="font-serif text-6xl text-gold">03</p>
            <h3 className="mt-6 text-2xl">Підтвердіть замовлення з нами</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Ми зателефонуємо для підтвердження. Або напишіть одразу:</p>
            <a href={telHref(s.phone)} className="mt-3 block font-serif text-2xl text-foreground">{s.phone}</a>
            <button onClick={() => ui.setQuick(true)} className="mt-6 h-12 w-full rounded-sm bg-primary text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground hover:opacity-90">Замовити аромат</button>
          </div>
        </div>
      </section>

      <section id="contacts" className="border-t border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <SectionHead eyebrow="Контакти" title="Підберемо аромат" italic="разом з вами" />
            <p className="mt-6 max-w-md text-muted-foreground">Не знаєте, що обрати? Зателефонуйте — розповімо про кожну композицію та допоможемо знайти ваш аромат.</p>
            <a href={telHref(s.phone)} className="mt-8 inline-flex h-13 items-center gap-3 rounded-sm bg-primary px-8 text-xs font-semibold uppercase tracking-[0.22em] text-primary-foreground hover:opacity-90"><Phone className="size-4" /> Зателефонувати</a>
          </div>
          <ul className="divide-y divide-border rounded-sm border border-border bg-card">
            {[
              { icon: Phone, t: "Телефон", d: <a href={telHref(s.phone)} className="text-foreground hover:text-gold">{s.phone}</a>, sub: s.hours },
              { icon: Truck, t: "Доставка", d: s.delivery },
              { icon: MapPin, t: "Локація", d: s.address },
              { icon: CreditCard, t: "Оплата", d: s.payment },
            ].map((r) => (
              <li key={r.t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-6">
                <r.icon className="mt-1 size-5 text-gold" strokeWidth={1.4} />
                <div>
                  <p className="eyebrow">{r.t}</p>
                  <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</div>
                  {r.sub && <p className="mt-1 text-xs text-muted-foreground">{r.sub}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
