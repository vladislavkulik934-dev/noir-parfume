import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ui, useCart } from "@/lib/store";
import { cartCount } from "@/lib/cart-math";

export const NAV = [
  { label: "Каталог", to: "/catalog" as const },
  { label: "Про магазин", to: "/" as const, hash: "about" },
  { label: "Як замовити", to: "/" as const, hash: "how" },
  { label: "Контакти", to: "/" as const, hash: "contacts" },
];

export function Header() {
  const count = cartCount(useCart());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${scrolled || open ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-background/60 backdrop-blur-sm"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => (
            <Link key={n.label} to={n.to} {...(n.hash ? { hash: n.hash } : {})} className="text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-gold">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={ui.openCart} aria-label="Відкрити кошик" className="relative grid size-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-gold hover:text-gold">
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-[0.65rem] font-semibold text-primary-foreground">{count}</span>
            )}
          </button>
          <button onClick={() => setOpen((v) => !v)} aria-label="Меню" className="grid size-11 place-items-center rounded-full border border-border md:hidden">
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 md:hidden">
          {NAV.map((n) => (
            <Link key={n.label} to={n.to} {...(n.hash ? { hash: n.hash } : {})} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-2xl text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
