import { Link } from "@tanstack/react-router";

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label="NOIR PARFUM — на головну">
      <span className={`font-serif tracking-[0.18em] text-foreground ${small ? "text-lg" : "text-xl md:text-2xl"}`}>
        NOIR <span className="text-gold">PARFUM</span>
      </span>
      <span className="mt-1 text-[0.55rem] tracking-[0.42em] text-muted-foreground">НІШЕВІ АРОМАТИ</span>
    </Link>
  );
}
