import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Truck,
  ShieldCheck,
  RefreshCw,
  Scissors,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShoppingBag,
  Plus,
  Minus,
  Zap,
  X,
  Ruler,
  Star,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { isPreorderColor, isColorInStock } from "@/lib/products";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { formatGHS } from "@/lib/utils";
import { ProductPrice } from "@/components/product/ProductPrice";
import { productSizes, variantSizes, sizeLabel, sizeSystem } from "../../functions/lib/product-sizing.js";
import { BRAND_NAME } from "@/lib/constants";
import { useCart } from "@/hooks/useCart";
import { useInventoryAvailability } from "@/hooks/useInventoryAvailability";
import { SizeSelector } from "@/components/product/SizeSelector";
import { ColorSelector } from "@/components/product/ColorSelector";
import { ProductReviews } from "@/components/product/ProductReviews";
import { Reveal } from "@/components/ui/Reveal";

export function ProductDetailPage() {
  const { products, newPieces } = useProductCatalog();
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const carouselRef = useRef<HTMLDivElement>(null);

  // Find product from either main catalog or new pieces
  const allProducts = useMemo(() => [...products, ...newPieces], [products, newPieces]);
  const product = useMemo(() => {
    if (!productId) return undefined;
    const cleanId = productId.trim().toLowerCase();
    return allProducts.find((p) => {
      const pId = p.id.toLowerCase();
      return (
        pId === cleanId ||
        pId.replace(/^new-/, "") === cleanId.replace(/^new-/, "") ||
        p.name.toLowerCase() === cleanId ||
        p.name.toLowerCase().replace(/^the\s+/i, "").trim() === cleanId
      );
    });
  }, [allProducts, productId]);

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string>("");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setAddedFeedback(false);
    return () => {
      if (addedTimerRef.current !== null) window.clearTimeout(addedTimerRef.current);
      addedTimerRef.current = null;
    };
  }, [productId]);

  const ctaSectionRef = useRef<HTMLDivElement>(null);
  const sizeSelectorRef = useRef<HTMLDivElement>(null);

  // Accordion state
  const [openSection, setOpenSection] = useState<"craft" | "delivery" | "exchange" | null>("craft");

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [productId]);

  // Track when main CTA section is scrolled past
  useEffect(() => {
    const handleScroll = () => {
      if (!ctaSectionRef.current) return;
      const rect = ctaSectionRef.current.getBoundingClientRect();
      // Show sticky bar when the bottom of the main CTA section is above the viewport
      setShowStickyBar(rect.bottom < 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync default color and document title
  useEffect(() => {
    if (product) {
      document.title = `${product.name} — ${BRAND_NAME}`;
      setSelectedColor(product.colors[0]?.name ?? "");
      setSelectedSize(sizeSystem(product.category) === "one" ? 0 : null);
      setQuantity(1);
      setError("");
    } else {
      document.title = `Product Not Found — ${BRAND_NAME}`;
    }
  }, [product]);

  const activeColor = selectedColor || product?.colors[0]?.name || "Obsidian";
  const inventory = useInventoryAvailability(product?.id);
  const catalogPreorder = product ? isPreorderColor(product.id, activeColor, product.colors) : false;
  const selectedAvailable = selectedSize !== null ? inventory.availableFor(activeColor, selectedSize) : undefined;
  const selectedPreorder = catalogPreorder || (selectedAvailable !== undefined && quantity > selectedAvailable);
  const hasTrackedSizes = (product ? variantSizes(product, activeColor) : [])
    .some((size) => inventory.availableFor(activeColor, size) !== undefined);

  // Related products recommendation list: same category first, followed by others
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter((p) => p.id !== product.id && p.category === product.category);
    const otherCat = products.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...sameCat, ...otherCat].slice(0, 8);
  }, [product, products]);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth * 0.75;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-24 text-center sm:px-10">
        <h2 className="font-sans font-bold text-2xl uppercase tracking-tight text-foreground">
          Piece Not Found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested silhouette could not be found in our catalogue.
        </p>
        <Link
          to="/collection"
          className="mt-6 inline-flex items-center gap-2 bg-foreground px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.isSoldOut || inventory.loading || inventory.failed) return;
    if (selectedSize === null) {
      setError("Please select your size before adding to bag.");
      sizeSelectorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setError("");
    addItem(product, selectedSize, activeColor, quantity, false);
    setAddedFeedback(true);
    if (addedTimerRef.current !== null) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    if (product.isSoldOut || inventory.loading || inventory.failed) return;
    if (selectedSize === null) {
      setError("Please select your size before checkout.");
      sizeSelectorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setError("");
    addItem(product, selectedSize, activeColor, quantity, false);
    navigate("/checkout");
  };

  const toggleSection = (section: "craft" | "delivery" | "exchange") => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="mx-auto max-w-[1440px] [overflow-wrap:anywhere] px-4 sm:px-10 lg:px-14 py-8 sm:py-12 lg:py-16">
      <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {addedFeedback ? "Added to Bag" : ""}
      </span>
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
          </li>
          <li>&frasl;</li>
          <li>
            <Link to="/collection" className="hover:text-foreground transition-colors">
              Collection
            </Link>
          </li>
          <li>&frasl;</li>
          <li className="text-foreground font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left Column: Product Imagery */}
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1ECE3] border border-border/60">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out hover:scale-[1.02]"
            />
          </div>

        </div>

        {/* Right Column: Details & Ordering */}
        <div className="lg:col-span-5 min-w-0 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                  {product.category}
                </p>
              </div>
              <h1 className="mt-1.5 font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-foreground">
                {product.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="font-sans text-2xl font-bold tracking-tight text-foreground">
                  <ProductPrice product={product} />
                </span>
                <a
                  href="#reviews"
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="font-semibold text-foreground underline decoration-border group-hover:decoration-foreground underline-offset-4">
                    4.9 &bull; Verified Reviews
                  </span>
                </a>
              </div>
            </div>

            <hr className="border-border" />

            {/* Color Selector */}
            <ColorSelector
              colors={product.colors}
              selectedColor={activeColor}
              onSelectColor={(colour) => {
                setSelectedColor(colour);
                if (selectedSize !== null && !variantSizes(product, colour).includes(selectedSize)) setSelectedSize(null);
                setError("");
              }}
            />

            {/* Size Selector */}
            <div ref={sizeSelectorRef}>
              {!product.isSoldOut && <SizeSelector
                category={product.category}
                sizes={variantSizes(product, activeColor)}
                selectedSize={selectedSize}
                onSelectSize={(s) => {
                  setSelectedSize(s);
                  setError("");
                }}
                error={error}
              />}
              <div role="status" aria-live="polite" className="mt-2">
                  {!product.isSoldOut && selectedSize !== null && !inventory.loading && !inventory.failed && (
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${selectedPreorder ? "bg-amber-500" : "bg-emerald-600"}`} />
                    <span>
                      <span className="text-foreground">
                        {selectedPreorder
                          ? `${activeColor} · ${sizeLabel(product.category, selectedSize)} is available to pre-order.`
                          : selectedAvailable === undefined
                            ? `${activeColor} · ${sizeLabel(product.category, selectedSize)} is in stock.`
                            : `${activeColor} · ${sizeLabel(product.category, selectedSize)} has ${selectedAvailable} ${sizeSystem(product.category) === "eu" ? (selectedAvailable === 1 ? "pair" : "pairs") : (selectedAvailable === 1 ? "item" : "items")} available.`}
                      </span>
                    </span>
                  </p>
                )}
              </div>
              {inventory.loading && <p role="status" className="mt-2 text-xs text-muted-foreground">Checking availability…</p>}
              {inventory.failed && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  Availability could not be checked.{" "}
                  <button type="button" onClick={inventory.retry} className="underline">Retry</button>
                </p>
              )}
            </div>

            {/* Size Guide Trigger */}
            {sizeSystem(product.category) === "eu" && <button
              type="button"
              onClick={() => setSizeGuideOpen(true)}
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors w-fit cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5" />
              Size Guide
            </button>}

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                Quantity
              </label>
              <div className="flex items-center border border-border w-fit">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center text-xs font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(20, quantity + 1))}
                  aria-label="Increase quantity"
                  className="px-3.5 py-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div ref={ctaSectionRef} className="space-y-3 pt-2">
              {product.isSoldOut ? (
                <p role="status" className="border border-red-700 bg-red-700 px-6 py-4 text-center text-sm font-semibold text-white">Sold out</p>
              ) : selectedPreorder ? (
                <>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-all duration-200 hover:bg-accent hover:border-accent cursor-pointer shadow-sm"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {addedFeedback ? "Added to Bag" : "Add Pre-Order to Bag"}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full inline-flex items-center justify-center gap-2 border border-border bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:border-foreground transition-all duration-200 cursor-pointer"
                  >
                    <Zap className="h-3.5 w-3.5 text-accent" />
                    Pre-Order Now &mdash; Fast Checkout
                  </button>

                  <p className="text-center text-[11px] text-muted-foreground">
                    <span className="font-semibold text-foreground">Pre-Order Piece:</span> Handcrafted to order.
                  </p>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-all duration-200 hover:bg-accent hover:border-accent cursor-pointer shadow-sm"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {addedFeedback ? "Added to Bag" : "Add to Shopping Bag"}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full inline-flex items-center justify-center gap-2 border border-border bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:border-foreground transition-all duration-200 cursor-pointer"
                  >
                    <Zap className="h-3.5 w-3.5 text-accent" />
                    Buy Now &mdash; Fast Checkout
                  </button>

                  <p className="text-center text-[11px] text-muted-foreground">
                    {selectedSize === null && hasTrackedSizes
                      ? "Select a size to see availability."
                      : <><span className="font-semibold text-foreground">In Stock:</span> Available for nationwide delivery.</>}
                  </p>
                </>
              )}
            </div>

            {/* Product Details */}
            {product.details && (
              <div className="border-t border-border pt-5 space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-foreground">
                  Product Details
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {product.details.description}
                </p>
                <ul className="space-y-2">
                  {product.details.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                      <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Accordion Disclosures */}

            <div className="border-t border-border pt-4 space-y-3">
              {/* Craft & Leather Details */}
              <div className="border border-border/80">
                <button
                  type="button"
                  onClick={() => toggleSection("craft")}
                  className="flex w-full items-center justify-between p-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground hover:bg-secondary/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    Material & Leather Quality
                  </span>
                  {openSection === "craft" ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {openSection === "craft" && (
                  <div className="p-4 pt-0 text-xs leading-relaxed text-muted-foreground space-y-2">
                    <p>
                      Crafted from 100% genuine top-grain leather with full leather lining for maximum breathability and lasting comfort. Designed with reinforced welt stitching and high-density slip-resistant soles.
                    </p>
                  </div>
                )}
              </div>

              {/* Delivery Parameters */}
              <div className="border border-border/80">
                <button
                  type="button"
                  onClick={() => toggleSection("delivery")}
                  className="flex w-full items-center justify-between p-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground hover:bg-secondary/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-accent" />
                    Nationwide Delivery &amp; Timeline
                  </span>
                  {openSection === "delivery" ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {openSection === "delivery" && (
                  <div className="p-4 pt-0 text-xs leading-relaxed text-muted-foreground space-y-2.5">
                    {selectedPreorder ? (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-900 dark:text-amber-200 font-medium leading-relaxed">
                          <strong>Pre-Order Piece ({activeColor}):</strong> Handcrafted to order. Delivery estimates appear at checkout after you select your region.
                      </div>
                    ) : (
                      <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-900 dark:text-emerald-200 font-medium leading-relaxed">
                          <strong>In-Stock Piece ({activeColor}):</strong> Nationwide delivery. Select your region at checkout to see the estimate.
                      </div>
                    )}
                    <p>We deliver nationwide.</p>
                    <p className="text-[11px] opacity-80">* The courier collects its delivery fee directly from the customer upon delivery; it is not included in online payment.</p>
                  </div>
                )}
              </div>

              {/* Exchange Policy */}
              <div className="border border-border/80">
                <button
                  type="button"
                  onClick={() => toggleSection("exchange")}
                  className="flex w-full items-center justify-between p-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground hover:bg-secondary/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-accent" />
                    48-Hour Size Exchange Guarantee
                  </span>
                  {openSection === "exchange" ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                {openSection === "exchange" && (
                  <div className="p-4 pt-0 text-xs leading-relaxed text-muted-foreground space-y-2">
                    <p>
                      If your loafers do not fit exactly as expected, contact our WhatsApp line within 48 hours of delivery for an effortless size exchange in original unworn condition.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Product Reviews & Rating Bars Block */}
      <div id="reviews">
        <ProductReviews productId={product.id} productName={product.name} />
      </div>

      {/* Related Products Horizontal Scrollable Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 sm:mt-28 border-t border-border pt-16 sm:pt-24 lg:pt-28 overflow-hidden">
          {/* Header with Title and Scroll Controls */}
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
              <div className="flex flex-col items-start gap-2.5 max-w-2xl">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
                  Complementary Silhouettes
                </p>
                <h2
                  className="font-sans font-extrabold uppercase tracking-tight text-foreground"
                  style={{
                    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                    lineHeight: 1.05,
                  }}
                >
                  You May Also Like.
                </h2>
                <p className="font-sans text-sm leading-relaxed text-muted-foreground mt-1">
                  Explore our curated selection of handcrafted loafers designed to complement your personal style.
                </p>
              </div>

              {/* Carousel Navigation Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollCarousel("left")}
                  aria-label="Scroll left"
                  className="h-10 w-10 border border-border flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel("right")}
                  aria-label="Scroll right"
                  className="h-10 w-10 border border-border flex items-center justify-center text-foreground hover:border-foreground hover:bg-foreground hover:text-background transition-all cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <Link
                  to="/collection"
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
            ref={carouselRef}
            className="relative flex gap-5 sm:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="w-[280px] max-w-full sm:w-[320px] lg:w-[340px] shrink-0 snap-start flex flex-col justify-between"
              >
                <Link
                  to={`/collection/${p.id}`}
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1ECE3] block group focus-visible:ring-2 focus-visible:ring-accent outline-none"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {p.category}
                    </p>
                    <Link to={`/collection/${p.id}`} className="hover:text-accent transition-colors">
                      <h3 className="mt-1 font-sans font-semibold text-sm sm:text-base uppercase tracking-tight text-foreground">
                        {p.name}
                      </h3>
                    </Link>
                  </div>
                  <span className="shrink-0 font-sans text-sm font-semibold tracking-tight text-foreground">
                    <ProductPrice product={p} />
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 items-center justify-between text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="uppercase tracking-[0.16em]">Colours</span>
                    <span className="flex flex-wrap items-center gap-1.5">
                      {p.colors.map((c) => (
                        <span
                          key={c.name}
                          title={`${c.name} (${isColorInStock(p.id, c.name, p.colors) ? "In Stock" : "Pre-Order"})`}
                          className="h-3 w-3 rounded-full border border-border cursor-help"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </span>
                  </div>
                  <span className="border border-border px-2 py-0.5 uppercase tracking-[0.16em]">
                    {p.sizes?.length ? `EU ${productSizes(p).join(", ")}` : "EU 37–45"}
                  </span>
                </div>

                <Link
                  to={`/collection/${p.id}`}
                  className="mt-5 inline-flex items-center justify-center border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent"
                >
                  Select Size &amp; Buy
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[85vh] flex flex-col bg-background border border-border shadow-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4 shrink-0">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-accent" />
                <h2 className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-foreground">
                  Size Guide & Conversions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-5 space-y-4 overflow-y-auto flex-1">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our footwear uses <span className="font-semibold text-foreground">EU sizing</span>. Find your UK equivalent size and foot length in centimetres below:
              </p>

              {/* Size Table */}
              <div className="border border-border overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-border bg-secondary/40">
                      <th className="px-3.5 py-2.5 font-bold uppercase tracking-[0.14em] text-foreground">EU</th>
                      <th className="px-3.5 py-2.5 font-bold uppercase tracking-[0.14em] text-foreground">UK</th>
                      <th className="px-3.5 py-2.5 font-bold uppercase tracking-[0.14em] text-foreground">Foot Length</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { eu: 37, uk: "4.0", cm: "23.0 cm" },
                      { eu: 38, uk: "5.0", cm: "24.0 cm" },
                      { eu: 39, uk: "5.5", cm: "24.5 cm" },
                      { eu: 40, uk: "6.5", cm: "25.5 cm" },
                      { eu: 41, uk: "7.0", cm: "26.0 cm" },
                      { eu: 42, uk: "8.0", cm: "27.0 cm" },
                      { eu: 43, uk: "9.0", cm: "27.5 cm" },
                      { eu: 44, uk: "9.5", cm: "28.5 cm" },
                      { eu: 45, uk: "10.5", cm: "29.0 cm" },
                    ].map(({ eu, uk, cm }, i) => (
                      <tr
                        key={eu}
                        className={`border-b border-border/60 last:border-0 transition-colors ${
                          selectedSize === eu ? "bg-accent/15" : i % 2 === 0 ? "" : "bg-secondary/20"
                        }`}
                      >
                        <td className={`px-3.5 py-2 font-bold ${selectedSize === eu ? "text-accent" : "text-foreground"}`}>
                          EU {eu}
                        </td>
                        <td className="px-3.5 py-2 text-foreground/80">UK {uk}</td>
                        <td className="px-3.5 py-2 text-foreground/80">{cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-secondary/30 border border-border/60 p-3 text-[11px] text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Fit Advice:</span> Measure from heel to your longest toe on a flat surface. If you are between sizes, we recommend selecting one size up.
              </div>
            </div>

            {/* Modal Footer with Close Button */}
            <div className="border-t border-border p-4 shrink-0 bg-background">
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="w-full border border-foreground bg-foreground py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-background hover:bg-accent hover:border-accent transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom CTA Bar (Displays when scrolled past main CTAs) */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border shadow-sm py-2.5 sm:py-3.5 px-4 sm:px-8 transition-transform duration-300 ease-out ${
          showStickyBar ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-[1440px] flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
          
          {/* Top on mobile / Left on desktop: Thumbnail & Info */}
          <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.image}
                alt={product.name}
                className="h-10 w-9 sm:h-12 sm:w-10 object-cover border border-border shrink-0 bg-[#F1ECE3]"
              />
              <div className="min-w-0">
                <h3 className="font-sans font-bold text-xs sm:text-sm uppercase tracking-tight text-foreground truncate">
                  {product.name}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground mt-0.5">
                  <span className="font-bold text-foreground">{formatGHS(product.priceGHS)}</span>
                  <span>&bull;</span>
                  <span className="truncate">{activeColor}</span>
                  <span>&bull;</span>
                  <button
                    type="button"
                    onClick={() => sizeSelectorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    className="font-semibold text-foreground underline decoration-border hover:decoration-foreground cursor-pointer shrink-0"
                  >
                    {selectedSize !== null ? sizeLabel(product.category, selectedSize) : "Select Size"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom on mobile / Right on desktop: Action Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={handleAddToCart}
              className="min-w-0 min-h-11 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border border-foreground bg-foreground px-2 sm:px-6 py-2.5 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-background transition-colors hover:bg-accent hover:border-accent cursor-pointer shadow-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>
                {addedFeedback ? "Added to Bag" : selectedPreorder ? "Add Pre-Order" : "Add to Bag"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="min-w-0 min-h-11 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border border-border bg-background px-2 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:border-foreground transition-colors cursor-pointer"
            >
              <Zap className="h-3 w-3 text-accent" />
              <span>{selectedPreorder ? "Pre-Order" : "Buy Now"}</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
