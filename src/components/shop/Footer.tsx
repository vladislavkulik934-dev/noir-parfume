import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { useSettings } from "@/lib/store";
import { telHref } from "@/lib/types";

export function Footer() {
  const s = useSettings();
  const cats = [
    { label: "Усі аромати", cat: undefined },
    { label: "Жіночі", cat: "women" },
    { label: "Чоловічі", cat: "men" },
    { label: "Унісекс", cat: "unisex" },
  ];
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Магазин нішевої парфумерії: вишукані композиції, натхненні культовими ароматами світу. Допоможемо знайти саме ваш.
          </p>
          <a href={telHref(s.phone)} className="mt-5 inline-block font-serif text-2xl text-gold">{s.phone}</a>
        </div>
        <div>
          <p className="eyebrow mb-4">Каталог</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {cats.map((c) => (
              <li key={c.label}><Link to="/catalog" search={c.cat ? { category: c.cat } : {}} className="hover:text-foreground">{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Інформація</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/" hash="about" className="hover:text-foreground">Про магазин</Link></li>
            <li><Link to="/" hash="how" className="hover:text-foreground">Як замовити</Link></li>
            <li><Link to="/" hash="contacts" className="hover:text-foreground">Контакти</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs tracking-widest text-muted-foreground">
        © 2026 NOIR PARFUM · {s.city}
      </div>
    </footer>
  );
}
