import { Link } from "react-router-dom";
import { ArrowRight, Instagram, ShoppingBag } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";
import { useProductCatalog } from "@/context/ProductCatalogContext";

import look1 from "@/assets/clients-look/client_look1.jpg";
import look2 from "@/assets/clients-look/client_look2.jpg";
import look3 from "@/assets/clients-look/client_look3.jpg";
import look4 from "@/assets/clients-look/client_look4.jpg";
import look5 from "@/assets/clients-look/client_look5.jpg";
import look6 from "@/assets/clients-look/client_look6.jpg";
import look7 from "@/assets/clients-look/client_look7.jpg";
import look8 from "@/assets/clients-look/client_look8.jpg";
import look9 from "@/assets/clients-look/client_look9.webp";

const CLIENT_LOOKS = [
  { id: 1, src: look1, alt: "Client styling Sernas – Look 1" },
  { id: 2, src: look2, alt: "Client styling Sernas – Look 2" },
  { id: 3, src: look3, alt: "Client styling Sernas – Look 3" },
  { id: 4, src: look4, alt: "Client styling Sernas – Look 4" },
  { id: 5, src: look5, alt: "Client styling Sernas – Look 5" },
  { id: 6, src: look6, alt: "Client styling Sernas – Look 6" },
  { id: 7, src: look7, alt: "Client styling Sernas – Look 7" },
  { id: 8, src: look8, alt: "Client styling Sernas – Look 8" },
  { id: 9, src: look9, alt: "Client styling Sernas – Look 9" },
];

export function ShopTrending() {
  const { products } = useProductCatalog();
  const trending = products.filter((product) => product.isTrending).slice(0, 8);

  return (
    <section className="border-t border-border bg-secondary/10 py-16 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">

        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-14">
            <div className="flex flex-col items-start gap-2.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <Instagram className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                  The Collection
                </p>
              </div>
              <h2
                className="font-sans font-extrabold uppercase tracking-tight text-foreground"
                style={{
                  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.05,
                }}
              >
                Shop Trending.
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
                Explore trending shoes, bags and apparel from Sernas.
              </p>
            </div>

            <Link
              to="/collection?category=trending"
              className="hidden sm:inline-flex items-center gap-1.5 border border-border px-4 py-2.5 text-xs uppercase font-medium tracking-wider text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all shrink-0"
            >
              Shop All Pieces
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {trending.length > 0 && (
          <div className="mb-14 sm:mb-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12">
            {trending.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}

        <div className="mb-6 sm:mb-8">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">As Worn By</p>
          <h3 className="mt-2 font-sans text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-foreground">Sernas in Style</h3>
          <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">See how our clients style their Sernas pieces.</p>
        </div>

        {/* Client looks */}
        <Reveal delay={80}>
          <div className="[column-count:2] sm:[column-count:3] [column-gap:12px] sm:[column-gap:16px]">
            {CLIENT_LOOKS.map((look) => (
              <Link
                key={look.id}
                to="/collection"
                className="group relative block mb-3 sm:mb-4 overflow-hidden break-inside-avoid bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={look.alt}
              >
                <img
                  src={look.src}
                  alt={look.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-2.5 pb-3 sm:pb-5 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out">
                  <span className="inline-flex max-w-[calc(100%-16px)] items-center justify-center gap-1.5 bg-background/95 border border-border/80 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground shadow-sm translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <ShoppingBag className="h-3 w-3 text-accent shrink-0" />
                    <span>Shop</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Mobile CTA */}
        <Reveal delay={120}>
          <div className="mt-8 flex justify-center sm:hidden">
            <Link
              to="/collection?category=trending"
              className="inline-flex items-center gap-1.5 border border-foreground bg-foreground px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-background hover:bg-accent hover:border-accent transition-all"
            >
              Shop All Pieces
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
