import { BRAND_NAME } from "@/lib/lookbook";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-serif text-base tracking-[0.22em]">{BRAND_NAME}</p>
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Curated premium footwear. Delivered across Ghana.
        </p>
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
