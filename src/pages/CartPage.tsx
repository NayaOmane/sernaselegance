import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatGHS } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND_NAME } from "@/lib/constants";
import { sizeLabel } from "../../functions/lib/product-sizing.js";

export function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, subtotalGHS } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Shopping Bag — ${BRAND_NAME}`;
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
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
          <li className="text-foreground font-semibold">Shopping Bag</li>
        </ol>
      </nav>

      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b border-border pb-6 gap-2">
          <div>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">
              Bag Review
            </p>
            <h1 className="mt-1 font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-foreground">
              Your Shopping Bag ({totalItems})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors cursor-pointer self-start sm:self-auto"
            >
              Clear Entire Bag
            </button>
          )}
        </div>
      </Reveal>

      {items.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-border bg-secondary/30 text-muted-foreground mb-6">
            <ShoppingBag className="h-10 w-10 stroke-[1.25]" />
          </div>
          <h2 className="font-sans font-bold text-xl uppercase tracking-tight text-foreground">
            Your shopping bag is empty
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Explore the Sernas collection and add your favourite pieces.
          </p>
          <Link
            to="/collection"
            className="mt-8 inline-flex items-center gap-2 border border-foreground bg-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-background hover:bg-accent hover:border-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Items Table / Cards */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border border-border divide-y divide-border">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:items-center justify-between bg-background hover:bg-secondary/15 transition-colors"
                >
                  {/* Thumbnail & Info */}
                  <div className="flex gap-4 sm:gap-6 items-center">
                    <Link
                      to={`/collection/${item.product.id}`}
                      className="relative aspect-square h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden bg-[#F1ECE3] border border-border/80"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {item.product.category}
                      </p>
                      <Link
                        to={`/collection/${item.product.id}`}
                        className="font-sans font-bold text-sm sm:text-base uppercase tracking-tight text-foreground hover:text-accent transition-colors block mt-0.5"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                        Size: <span className="font-semibold text-foreground">{sizeLabel(item.product.category, item.size)}</span> &middot; Colour:{" "}
                        <span className="font-semibold text-foreground">{item.color}</span>
                      </p>
                      <p className="text-xs font-semibold text-foreground mt-1.5 sm:hidden">
                        {formatGHS(item.product.priceGHS)} each
                      </p>
                    </div>
                  </div>

                  {/* Controls & Price */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-8 pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60">
                    <div className="hidden sm:block text-right">
                      <span className="text-xs font-medium text-muted-foreground block">Unit</span>
                      <span className="text-xs font-semibold text-foreground">
                        {formatGHS(item.product.priceGHS)}
                      </span>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Total for this line */}
                    <div className="text-right min-w-[90px]">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground block sm:hidden">Total</span>
                      <span className="font-sans font-bold text-sm sm:text-base text-foreground">
                        {formatGHS(item.product.priceGHS * item.quantity)}
                      </span>
                    </div>

                    {/* Trash */}
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                      className="text-muted-foreground hover:text-destructive transition-colors p-1.5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-foreground hover:text-accent transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4 border border-border p-6 sm:p-8 bg-secondary/15 space-y-6">
            <h2 className="font-sans font-bold text-base uppercase tracking-[0.16em] text-foreground border-b border-border pb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs uppercase tracking-wider">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Items Subtotal</span>
                <span className="font-sans font-semibold text-foreground">
                  {formatGHS(subtotalGHS)}
                </span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Nationwide Delivery</span>
                <span className="text-[11px] font-medium text-foreground">Calculated at delivery</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Verification</span>
                <span className="text-[11px] font-semibold text-emerald-600">Active MoMo / Cash</span>
              </div>
            </div>

            <hr className="border-border" />

            <div className="flex items-baseline justify-between">
              <span className="font-sans font-bold text-sm uppercase tracking-wider text-foreground">
                Estimated Total
              </span>
              <span className="font-sans font-extrabold text-2xl text-foreground">
                {formatGHS(subtotalGHS)}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-background transition-all duration-200 hover:bg-accent hover:border-accent cursor-pointer shadow-sm"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Trust Signals */}
            <div className="border-t border-border pt-6 space-y-3.5 text-xs text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <Truck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>Select your region at checkout for a delivery estimate.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>100% genuine leather verified before delivery.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <RefreshCw className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>48-Hour size exchange guarantee on all unworn pairs.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
