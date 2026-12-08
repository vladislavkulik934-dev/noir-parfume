import type { ReactNode } from "react";
export const inputCls = "h-11 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-hidden focus:border-gold";
export function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
