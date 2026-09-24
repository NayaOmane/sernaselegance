import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { PRODUCTS, CATEGORY_TABS } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(categoryParam);

  const handleSelectCategory = (catId: string) => {
    setActiveCategory(catId);
    if (catId === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
      <Reveal>
        <div className="flex flex-col items-start gap-2.5 max-w-2xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
            Curated Catalogue
          </p>
          <h1
            className="font-sans font-extrabold uppercase tracking-tight text-foreground"
            style={{
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              lineHeight: 1.05,
            }}
          >
            The Full Collection.
          </h1>
          <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
            Handcrafted from 100% genuine leather with robust construction, refined silhouettes, and nationwide express dispatch.
          </p>
        </div>
      </Reveal>

      {/* Sticky Category Filter Tabs Bar */}
      <div className="sticky top-14 sm:top-16 z-30 -mx-6 sm:-mx-10 lg:-mx-14 px-6 sm:px-10 lg:px-14 py-3.5 sm:py-4 bg-background border-b border-border/60 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.05)] transition-all mt-8">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleSelectCategory(tab.id)}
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
          <Reveal key={p.id} delay={(i % 4) * 50} className="grid grid-rows-[subgrid] row-span-4 gap-y-0">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
