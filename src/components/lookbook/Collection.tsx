import { useState } from "react";
import { PRODUCTS, type Product } from "@/lib/lookbook";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

const CATEGORY_TABS = [
  { id: "all", label: "All Loafers" },
  { id: "Mary Jane Platform Loafers", label: "Mary Jane Platform", price: "GHS 250.00" },
  { id: "Flat Sole Loafers", label: "Flat Sole", price: "GHS 250.00" },
  { id: "Chunky Loafers", label: "Chunky", price: "GHS 400.00" },
  { id: "Extra Chunky Loafers", label: "Extra Chunky", price: "GHS 400.00" },
];

export function Collection({ onRequest }: { onRequest: (p: Product) => void }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="collection" className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-28">
      <Reveal>
        <div className="flex flex-col items-start gap-2.5 max-w-2xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
            The Collection
          </p>
          <h2
            className="font-sans font-extrabold uppercase tracking-tight text-foreground"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
              lineHeight: 1.05,
            }}
          >
            Curated Silhouettes. <br className="hidden sm:block" />
            One uncompromising standard.
          </h2>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
            Each pair is handcrafted from 100% premium genuine leather, verified before delivery, and dispatched nationwide.
          </p>
        </div>
      </Reveal>

      {/* Sticky Category Filter Tabs Bar */}
      <div className="sticky top-0 z-30 -mx-6 sm:-mx-10 lg:-mx-14 px-6 sm:px-10 lg:px-14 py-3.5 sm:py-4 bg-background/90 backdrop-blur-md border-b border-border/60 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)] transition-all">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`shrink-0 font-sans text-xs uppercase tracking-wider px-3.5 py-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-foreground text-background font-bold shadow-sm"
                    : "bg-secondary/60 text-foreground/70 hover:text-foreground hover:bg-secondary font-medium"
                }`}
              >
                {tab.label}
                {tab.price && <span className="ml-1.5 opacity-80 font-normal">({tab.price})</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 sm:gap-x-6 sm:gap-y-14 lg:gap-x-8 lg:gap-y-16">
        {filteredProducts.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 60} className="grid grid-rows-[subgrid] row-span-4 gap-y-0">
            <ProductCard product={p} onRequest={onRequest} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
