import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/lookbook";

import item1 from "@/assets/new-products/download - 2026-08-25T083236.879.webp";
import item2 from "@/assets/new-products/Gemini_Generated_Image_sm5j9nsm5j9nsm5j (1).webp";
import item3 from "@/assets/new-products/Preview Outono _ Inverno 🍁 Prepare-se para uma coleção repleta de produtos incríveis!.webp";
import item4 from "@/assets/new-products/ChatGPT Image Aug 25, 2026, 05_12_55 AM.webp";
import item5 from "@/assets/new-products/Simplicity is the ultimate sophistication__GIO+ FW25 Collection.webp";

interface NewPiecesProps {
  onRequest?: (product: Product) => void;
}

const NEW_PIECES_DATA = [
  {
    id: "new-rem-trench-1",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: item1,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "new-rem-trench-2",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: item2,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "new-rem-trench-3",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: item3,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "new-rem-trench-4",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: item4,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
  {
    id: "new-rem-trench-5",
    name: "REM TRENCH - TAUPE",
    category: "New Piece",
    priceGHS: 250,
    image: item5,
    colors: [
      { name: "Taupe", hex: "#8B7355" },
      { name: "Obsidian", hex: "#121212" },
    ],
  },
];

export function NewPieces({ onRequest }: NewPiecesProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollToCollection = () => {
    const el = document.getElementById("collection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-[#FAF8F5] text-foreground py-16 sm:py-20 lg:py-24 overflow-hidden border-b border-border/30">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header: Title & Subtitle */}
        <div className="max-w-2xl flex flex-col items-start">
          <h2
            className="font-sans font-extrabold uppercase tracking-tight text-foreground"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
              lineHeight: 1.05,
            }}
          >
            NEW PIECES, NEW STYLE
          </h2>
          <p className="mt-2.5 font-sans font-normal text-muted-foreground text-sm sm:text-base">
            A considered selection for everyday elegance.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative mt-8 sm:mt-10">
          {/* Scroll Track */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NEW_PIECES_DATA.map((product, index) => (
              <div
                key={product.id + index}
                onClick={() => onRequest?.(product)}
                className="group relative shrink-0 w-[260px] snap-start cursor-pointer select-none"
              >
                {/* 260x350 Product Image Container */}
                <div className="relative w-[260px] h-[350px] overflow-hidden bg-neutral-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Overlay navigation arrows on first product card as depicted in reference */}
                  {index === 0 && (
                    <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none">
                      <button
                        type="button"
                        aria-label="Previous slide"
                        onClick={(e) => {
                          e.stopPropagation();
                          scroll("left");
                        }}
                        className="pointer-events-auto flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md backdrop-blur-xs transition-all hover:bg-white hover:scale-110 active:scale-95"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next slide"
                        onClick={(e) => {
                          e.stopPropagation();
                          scroll("right");
                        }}
                        className="pointer-events-auto flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md backdrop-blur-xs transition-all hover:bg-white hover:scale-110 active:scale-95"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Product Metadata */}
                <div className="mt-3.5 space-y-1">
                  <p className="font-sans font-semibold text-xs sm:text-[13px] uppercase tracking-wide text-foreground group-hover:text-accent transition-colors">
                    {product.name}
                  </p>
                  <p className="font-sans font-normal text-xs sm:text-[13px] text-foreground/80">
                    GHS {product.priceGHS.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Collection Link */}
        <div className="mt-8 sm:mt-10">
          <button
            onClick={scrollToCollection}
            className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-foreground transition-all hover:text-accent underline-offset-4 hover:underline focus-visible:outline-none"
          >
            EXPLORE COLLECTION
          </button>
        </div>
      </div>
    </section>
  );
}
