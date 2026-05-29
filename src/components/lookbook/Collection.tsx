import { PRODUCTS, type Product } from "@/lib/lookbook";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function Collection({ onRequest }: { onRequest: (p: Product) => void }) {
  return (
    <section id="collection" className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-28">
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              The Collection
            </p>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.05] tracking-tight sm:text-[52px]">
              Six silhouettes. <br className="hidden sm:block" />
              One uncompromising standard.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground sm:mt-2">
            Each pair is hand-selected, premium sourced, and verified before delivery. Shipped to
            your door from Kumasi.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-5 gap-y-14 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
        {PRODUCTS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 80} className="grid grid-rows-[subgrid] row-span-4 gap-y-0">
            <ProductCard product={p} onRequest={onRequest} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
