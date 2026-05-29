import { BRAND_NAME } from "@/lib/lookbook";

export function Header() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 sm:h-16 sm:px-8">
        <a href="#top" className="font-serif text-base tracking-[0.22em] sm:text-lg">
          {BRAND_NAME}
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {[
            { label: "How It Works", id: "how-it-works" },
            { label: "Collection", id: "collection" },
            { label: "Reviews", id: "reviews" },
            { label: "About", id: "about" },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-accent"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={() => scrollTo("collection")}
            className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/90 transition-colors hover:text-accent sm:inline-flex lg:hidden"
          >
            View Collection
          </button>
          <span className="inline-flex items-center gap-2 border border-border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/80 sm:text-[11px]">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600" />
            </span>
            <span className="hidden sm:inline">Dispatch:&nbsp;</span>Nationwide Active
          </span>
        </div>
      </div>
    </header>
  );
}
