import { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { PRODUCTS } from "@/lib/products";
import { BRAND_NAME } from "@/lib/constants";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import {
  ChevronDown,
  Sparkles,
  TrendingUp,
  RotateCcw,
  SlidersHorizontal,
  ArrowUp,
} from "lucide-react";

const CATEGORY_OPTIONS = [
  { id: "all", label: "All Categories", badge: "25" },
  { id: "new-arrivals", label: "New Arrivals", badge: "6", icon: Sparkles },
  { id: "trending", label: "Trending", badge: "9", icon: TrendingUp },
  { id: "Mary Jane Platform Loafers", label: "Mary Jane Platform", badge: "6" },
  { id: "Flat Sole Loafers", label: "Flat Sole", badge: "6" },
  { id: "Chunky Loafers", label: "Chunky", badge: "7" },
  { id: "Extra Chunky Loafers", label: "Extra Chunky", badge: "6" },
];

const SIZE_OPTIONS = [
  { id: "all", label: "All Sizes" },
  { id: "37", label: "EU 37" },
  { id: "38", label: "EU 38" },
  { id: "39", label: "EU 39" },
  { id: "40", label: "EU 40" },
  { id: "41", label: "EU 41" },
  { id: "42", label: "EU 42" },
  { id: "43", label: "EU 43" },
  { id: "44", label: "EU 44" },
  { id: "45", label: "EU 45" },
];

const COLOR_OPTIONS = [
  { id: "all", label: "All Colors", hex: null },
  { id: "black", label: "Obsidian / Black", hex: "#121212" },
  { id: "cognac", label: "Cognac", hex: "#8B4A24" },
  { id: "espresso", label: "Espresso / Brown", hex: "#3D2B1F" },
  { id: "taupe", label: "Taupe", hex: "#8B7355" },
  { id: "ivory", label: "Ivory", hex: "#EFE8DA" },
  { id: "burgundy", label: "Burgundy / Oxblood", hex: "#5C1A1B" },
  { id: "charcoal", label: "Charcoal", hex: "#2A2A2A" },
  { id: "bordeaux", label: "Bordeaux", hex: "#4C1C24" },
  { id: "olive", label: "Olive", hex: "#4A533C" },
];

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [activeSize, setActiveSize] = useState("all");
  const [activeColor, setActiveColor] = useState("all");

  const [openDropdown, setOpenDropdown] = useState<"category" | "size" | "color" | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = `Collection — ${BRAND_NAME}`;
  }, []);

  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Track when main filter block is scrolled past
  useEffect(() => {
    const handleScroll = () => {
      if (!filterRef.current) return;
      const rect = filterRef.current.getBoundingClientRect();
      // When the bottom of the filter container passes below the navbar threshold (~70px)
      setShowStickyBar(rect.bottom < 70);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToFilters = () => {
    if (filterRef.current) {
      const navOffset = 90;
      const elementPosition = filterRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleSelectCategory = (catId: string) => {
    setActiveCategory(catId);
    setOpenDropdown(null);
    if (catId === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  const handleSelectSize = (sizeId: string) => {
    setActiveSize(sizeId);
    setOpenDropdown(null);
  };

  const handleSelectColor = (colorId: string) => {
    setActiveColor(colorId);
    setOpenDropdown(null);
  };

  const resetAllFilters = () => {
    setActiveCategory("all");
    setActiveSize("all");
    setActiveColor("all");
    setOpenDropdown(null);
    searchParams.delete("category");
    setSearchParams(searchParams, { replace: true });
  };

  const isFilterApplied = activeCategory !== "all" || activeSize !== "all" || activeColor !== "all";

  // Filter products by all 3 dimensions
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Category Filter
      if (activeCategory !== "all") {
        if (activeCategory === "new-arrivals" || activeCategory === "New Arrivals") {
          if (!product.isNewArrival) return false;
        } else if (activeCategory === "trending" || activeCategory === "Trending") {
          if (!product.isTrending) return false;
        } else {
          if (product.category !== activeCategory) return false;
        }
      }

      // 2. Size Filter
      if (activeSize !== "all") {
        const sizeNum = parseInt(activeSize, 10);
        if (sizeNum < 37 || sizeNum > 45) return false;
      }

      // 3. Color Filter
      if (activeColor !== "all") {
        const matchesColor = product.colors.some((c) => {
          const cName = c.name.toLowerCase();
          if (activeColor === "black")
            return cName.includes("black") || cName.includes("obsidian") || cName.includes("onyx");
          if (activeColor === "cognac") return cName.includes("cognac");
          if (activeColor === "espresso")
            return cName.includes("espresso") || cName.includes("brown");
          if (activeColor === "taupe") return cName.includes("taupe");
          if (activeColor === "ivory") return cName.includes("ivory");
          if (activeColor === "burgundy")
            return cName.includes("burgundy") || cName.includes("oxblood");
          if (activeColor === "charcoal") return cName.includes("charcoal");
          if (activeColor === "bordeaux") return cName.includes("bordeaux");
          if (activeColor === "olive") return cName.includes("olive");
          return cName.includes(activeColor);
        });
        if (!matchesColor) return false;
      }

      return true;
    });
  }, [activeCategory, activeSize, activeColor]);

  // Selected label helpers
  const selectedCategoryObj =
    CATEGORY_OPTIONS.find((c) => c.id === activeCategory) || CATEGORY_OPTIONS[0];
  const selectedSizeObj = SIZE_OPTIONS.find((s) => s.id === activeSize) || SIZE_OPTIONS[0];
  const selectedColorObj = COLOR_OPTIONS.find((c) => c.id === activeColor) || COLOR_OPTIONS[0];

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
      
      {/* Header */}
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

      {/* Main 3 Dropdowns Filter Bar */}
      <div
        ref={filterRef}
        className="mt-8 sm:mt-10 border border-border/80 bg-secondary/15 p-4 sm:p-5 transition-all relative z-30"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Dropdowns Group */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full md:w-auto md:flex md:items-center">
            
            {/* 1. Category Dropdown */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1.5 sm:hidden">
                Category
              </label>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "category" ? null : "category")}
                className={`w-full md:w-[220px] flex items-center justify-between gap-2 border px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all bg-background cursor-pointer ${
                  activeCategory !== "all"
                    ? "border-foreground bg-foreground text-background font-bold shadow-sm"
                    : "border-border/90 text-foreground hover:border-foreground/50"
                }`}
                aria-haspopup="listbox"
                aria-expanded={openDropdown === "category"}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="truncate">{selectedCategoryObj.label}</span>
                </div>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdown === "category" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "category" && (
                <div className="absolute left-0 top-full mt-1.5 w-full md:w-[240px] bg-background border border-border/80 shadow-xl py-1.5 z-50">
                  {CATEGORY_OPTIONS.map((cat) => {
                    const isSelected = activeCategory === cat.id;
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-foreground text-background font-bold"
                            : "text-foreground hover:bg-secondary/60"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {Icon && (
                            <Icon
                              className={`h-3 w-3 ${
                                isSelected ? "text-accent" : "text-accent/90"
                              }`}
                            />
                          )}
                          <span>{cat.label}</span>
                        </div>
                        {cat.badge && (
                          <span
                            className={`text-[10px] ${
                              isSelected ? "text-background/80 font-normal" : "text-muted-foreground"
                            }`}
                          >
                            {cat.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Size Dropdown */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1.5 sm:hidden">
                Size
              </label>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "size" ? null : "size")}
                className={`w-full md:w-[150px] flex items-center justify-between gap-2 border px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all bg-background cursor-pointer ${
                  activeSize !== "all"
                    ? "border-foreground bg-foreground text-background font-bold shadow-sm"
                    : "border-border/90 text-foreground hover:border-foreground/50"
                }`}
                aria-haspopup="listbox"
                aria-expanded={openDropdown === "size"}
              >
                <span className="truncate">{selectedSizeObj.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdown === "size" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "size" && (
                <div className="absolute left-0 top-full mt-1.5 w-full md:w-[170px] bg-background border border-border/80 shadow-xl py-1.5 z-50 max-h-60 overflow-y-auto">
                  {SIZE_OPTIONS.map((size) => {
                    const isSelected = activeSize === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => handleSelectSize(size.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-foreground text-background font-bold"
                            : "text-foreground hover:bg-secondary/60"
                        }`}
                      >
                        <span>{size.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Color Dropdown */}
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1.5 sm:hidden">
                Color
              </label>
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === "color" ? null : "color")}
                className={`w-full md:w-[180px] flex items-center justify-between gap-2 border px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider transition-all bg-background cursor-pointer ${
                  activeColor !== "all"
                    ? "border-foreground bg-foreground text-background font-bold shadow-sm"
                    : "border-border/90 text-foreground hover:border-foreground/50"
                }`}
                aria-haspopup="listbox"
                aria-expanded={openDropdown === "color"}
              >
                <div className="flex items-center gap-2 truncate">
                  {selectedColorObj.hex && (
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-border shrink-0"
                      style={{ backgroundColor: selectedColorObj.hex }}
                    />
                  )}
                  <span className="truncate">{selectedColorObj.label}</span>
                </div>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdown === "color" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "color" && (
                <div className="absolute left-0 top-full mt-1.5 w-full md:w-[200px] bg-background border border-border/80 shadow-xl py-1.5 z-50 max-h-64 overflow-y-auto">
                  {COLOR_OPTIONS.map((color) => {
                    const isSelected = activeColor === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => handleSelectColor(color.id)}
                        className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs uppercase tracking-wider text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-foreground text-background font-bold"
                            : "text-foreground hover:bg-secondary/60"
                        }`}
                      >
                        {color.hex ? (
                          <span
                            className="h-3 w-3 rounded-full border border-border shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                        ) : (
                          <span className="h-3 w-3 rounded-full border border-dashed border-muted-foreground shrink-0" />
                        )}
                        <span>{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Clear All Button */}
            {isFilterApplied && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center justify-center gap-1.5 border border-border/80 px-3 py-2 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground hover:border-foreground transition-all bg-background cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}

          </div>

          {/* Right Status Count */}
          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t border-border/60 md:border-t-0">
            <span className="font-sans text-xs uppercase tracking-wider text-muted-foreground font-medium">
              Showing <strong className="text-foreground font-bold">{filteredProducts.length}</strong> of {PRODUCTS.length} Pieces
            </span>
          </div>

        </div>

      </div>

      {/* Crisp Solid Sticky Active Filter Bar (Appears under navbar when main filter is scrolled out) */}
      <div
        onClick={scrollToFilters}
        className={`fixed top-14 sm:top-16 left-0 right-0 z-40 bg-background border-b border-border shadow-md transition-all duration-300 cursor-pointer ${
          showStickyBar ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        title="Click to jump to filters at the top"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          
          {/* Active Filter Pills List */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
            <div className="flex items-center gap-1.5 text-accent shrink-0 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-foreground">
                Active:
              </span>
            </div>

            {/* Category Pill */}
            <span
              className={`shrink-0 inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                activeCategory !== "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border/80 bg-secondary/30 text-foreground"
              }`}
            >
              {selectedCategoryObj.icon && (
                <selectedCategoryObj.icon className="h-3 w-3 text-accent" />
              )}
              <span>{selectedCategoryObj.label}</span>
            </span>

            {/* Size Pill */}
            {activeSize !== "all" && (
              <span className="shrink-0 inline-flex items-center gap-1 border border-foreground bg-foreground text-background px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
                <span>Size: {selectedSizeObj.label}</span>
              </span>
            )}

            {/* Color Pill */}
            {activeColor !== "all" && (
              <span className="shrink-0 inline-flex items-center gap-1.5 border border-foreground bg-foreground text-background px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider">
                {selectedColorObj.hex && (
                  <span
                    className="h-2 w-2 rounded-full border border-white/40"
                    style={{ backgroundColor: selectedColorObj.hex }}
                  />
                )}
                <span>{selectedColorObj.label}</span>
              </span>
            )}

            {/* Counter */}
            <span className="shrink-0 hidden md:inline-block font-sans text-[11px] uppercase tracking-wider text-muted-foreground ml-1">
              ({filteredProducts.length} pieces)
            </span>
          </div>

          {/* Jump To Top Action */}
          <div className="flex items-center gap-1.5 text-foreground hover:text-accent font-sans text-[11px] font-bold uppercase tracking-wider shrink-0 transition-colors">
            <span className="hidden sm:inline">Change Filters</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </div>

        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 sm:gap-x-6 sm:gap-y-14 lg:gap-x-8 lg:gap-y-16">
          {filteredProducts.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 50} className="grid grid-rows-[subgrid] row-span-4 gap-y-0">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="mt-16 text-center border border-dashed border-border p-12 bg-secondary/10 max-w-xl mx-auto">
            <SlidersHorizontal className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-sans font-bold uppercase tracking-tight text-foreground text-base">
              No matching pieces found
            </h3>
            <p className="font-sans text-xs text-muted-foreground mt-1.5 leading-relaxed">
              No loafers currently match your combined filter selection. Try adjusting your category, size, or color choices.
            </p>
            <button
              onClick={resetAllFilters}
              className="mt-6 inline-flex items-center gap-1.5 border border-foreground bg-foreground px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-background hover:bg-accent hover:border-accent transition-all cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Filters
            </button>
          </div>
        </Reveal>
      )}

    </section>
  );
}
