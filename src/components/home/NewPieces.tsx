import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { isColorInStock } from "@/lib/products";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { formatGHS } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { productSizes, sizeSystem } from "../../../functions/lib/product-sizing.js";
import type { Product } from "@/lib/products";

function sizeBadge(product: Product) {
  const system = sizeSystem(product.category);
  if (system === "one") return "One Size";
  const sizes = productSizes(product);
  if (!sizes.length) return "";
  if (system === "eu" && sizes.every((size: number, index: number) => index === 0 || size === sizes[index - 1] + 1)) {
    return sizes.length === 1 ? `EU ${sizes[0]}` : `EU ${sizes[0]}–${sizes[sizes.length - 1]}`;
  }
  return system === "eu" ? `EU ${sizes.join(", ")}` : `Sizes ${sizes.join(", ")}`;
}

export function NewPieces() {
  const { newArrivals } = useProductCatalog();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const homepageArrivals = newArrivals.filter((product) => !product.isSoldOut).slice(0, 10);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!homepageArrivals.length) return null;

  return (
    <section className="border-t border-border bg-background py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header with Title and Scroll Controls */}
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
            <div className="flex flex-col items-start gap-2.5 max-w-2xl">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                New Arrivals
              </p>
              <h2
                className="font-sans font-extrabold uppercase tracking-tight text-foreground"
                style={{
                  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.05,
                }}
              >
                New Arrivals.
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
                Discover the latest shoes, bags and apparel from Sernas.
              </p>
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="h-10 w-10 border border-border flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="h-10 w-10 border border-border flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                to="/collection?category=new-arrivals"
                className="hidden sm:inline-flex items-center gap-1.5 border border-border px-4 py-2.5 text-xs uppercase font-medium tracking-wider text-foreground hover:border-foreground transition-all ml-2"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {homepageArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[280px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start flex flex-col justify-between"
            >
              <Link
                to={`/collection/${product.id}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1ECE3] block group focus-visible:ring-2 focus-visible:ring-accent outline-none"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                    {product.category}
                  </p>
                  <Link to={`/collection/${product.id}`} className="hover:text-accent transition-colors">
                    <h3 className="mt-1 font-sans font-semibold text-sm sm:text-base uppercase tracking-tight text-foreground">
                      {product.name}
                    </h3>
                  </Link>
                </div>
                <span className="shrink-0 font-sans text-sm font-semibold tracking-tight text-foreground">
                  {formatGHS(product.priceGHS)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="uppercase tracking-[0.16em]">Colours</span>
                  <span className="flex items-center gap-1.5">
                    {product.colors.map((c) => (
                      <span
                        key={c.name}
                        title={`${c.name} (${isColorInStock(product.id, c.name, product.colors) ? "In Stock" : "Pre-Order"})`}
                        className="h-3 w-3 rounded-full border border-border cursor-help"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </span>
                </div>
                {sizeBadge(product) && (
                  <span className="border border-border px-2 py-0.5 uppercase tracking-[0.16em]">
                    {sizeBadge(product)}
                  </span>
                )}
              </div>

              <Link
                to={`/collection/${product.id}`}
                className="mt-5 inline-flex items-center justify-center border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent"
              >
                View Product
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
