import { useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck, Clock } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatGHS } from "@/lib/utils";
import { sizeLabel } from "../../../functions/lib/product-sizing.js";
import { isPreorderColor } from "@/lib/products";
import { useDialogAccessibility } from "@/hooks/useDialogAccessibility";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalItems, subtotalGHS } = useCart();
  const navigate = useNavigate();
  const { dialogRef, initialFocusRef } = useDialogAccessibility(isOpen, closeCart, "cart-drawer-trigger");

  const hasPreorderItems = useMemo(
    () => items.some((item) => isPreorderColor(item.product.id, item.color, item.product.colors)),
    [items]
  );

  // Lock background scroll when cart drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity duration-300"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <div
        ref={dialogRef}
        id="shopping-bag-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="shopping-bag-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col justify-between bg-background border-l border-border shadow-md transition-transform duration-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-accent" />
            <h2 id="shopping-bag-title" className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-foreground">
              Shopping Bag ({totalItems})
            </h2>
          </div>
          <button
            ref={initialFocusRef}
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-border bg-secondary/40 text-muted-foreground mb-4">
                <ShoppingBag className="h-7 w-7 stroke-[1.5]" />
              </div>
              <p className="font-sans text-sm font-bold uppercase tracking-wider text-foreground">
                Your Bag is Empty
              </p>
              <p className="mt-1 text-xs text-muted-foreground max-w-[240px]">
                Explore the collection and add a piece to begin.
              </p>
              <Link
                to="/collection"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-background hover:bg-accent hover:border-accent transition-colors"
              >
                Browse Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const isPreorder = isPreorderColor(item.product.id, item.color, item.product.colors);
              return (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-border/60 pb-5 last:border-0"
                >
                  {/* Product Thumbnail */}
                  <Link
                    to={`/collection/${item.product.id}`}
                    onClick={closeCart}
                    className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden bg-[#F1ECE3] border border-border/80"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/collection/${item.product.id}`}
                          onClick={closeCart}
                          className="font-sans font-bold text-xs uppercase tracking-tight text-foreground hover:text-accent transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="text-muted-foreground hover:text-destructive transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <p className="text-[11px] text-muted-foreground uppercase tracking-wider">
                          {sizeLabel(item.product.category, item.size)} &middot; {item.color}
                        </p>
                        {isPreorder && (
                          <span className="text-[9px] font-bold uppercase text-amber-700 bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 px-1.5 py-0.2 border border-amber-300 dark:border-amber-800">
                            Pre-Order
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity and Price */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border/80">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-sans text-xs font-bold text-foreground">
                        {formatGHS(item.product.priceGHS * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Summary */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-4 bg-background">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider">
              <span className="text-muted-foreground">Estimated Subtotal</span>
              <span className="font-sans font-extrabold text-base text-foreground">
                {formatGHS(subtotalGHS)}
              </span>
            </div>

            {hasPreorderItems ? (
              <div className="flex items-start gap-2 text-[11px] text-amber-900 dark:text-amber-200 bg-amber-500/10 p-2.5 border border-amber-500/30 leading-snug">
                <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Contains <span className="font-bold">Pre-Order pieces</span> made to order. Delivery estimates appear at checkout.
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground bg-secondary/30 p-2.5 border border-border/60">
                <Truck className="h-3.5 w-3.5 text-accent shrink-0" />
                <span>Nationwide courier delivery. Select your region at checkout for an estimate.</span>
              </div>
            )}

            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center border border-foreground bg-foreground px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-background hover:bg-accent hover:border-accent transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
