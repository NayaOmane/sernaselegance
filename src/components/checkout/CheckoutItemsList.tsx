import { Link } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react";
import type { CartItem } from "@/context/CartContext";
import { formatGHS } from "@/lib/utils";

interface CheckoutItemsListProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CheckoutItemsList({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CheckoutItemsListProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <h2 className="font-sans font-bold text-lg uppercase tracking-tight text-foreground">
          Items in Order ({items.reduce((acc, i) => acc + i.quantity, 0)})
        </h2>
        <button
          type="button"
          onClick={onClearCart}
          className="text-xs uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="divide-y divide-border border border-border bg-background">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between hover:bg-secondary/15 transition-colors"
          >
            {/* Product Image & Details */}
            <div className="flex items-center gap-4">
              <Link
                to={`/collection/${item.product.id}`}
                className="relative aspect-square h-20 w-20 shrink-0 overflow-hidden bg-[#F1ECE3] border border-border/80"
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
                  className="font-sans font-bold text-sm uppercase tracking-tight text-foreground hover:text-accent transition-colors block mt-0.5"
                >
                  {item.product.name}
                </Link>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  Size: <span className="font-semibold text-foreground">EU {item.size}</span> &middot; Colour:{" "}
                  <span className="font-semibold text-foreground">{item.color}</span>
                </p>
                <p className="text-xs font-semibold text-foreground mt-1 sm:hidden">
                  {formatGHS(item.product.priceGHS)} each
                </p>
              </div>
            </div>

            {/* Stepper, Subtotal & Trash */}
            <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60">
              <div className="hidden sm:block text-right">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">Unit</span>
                <span className="text-xs font-semibold text-foreground">
                  {formatGHS(item.product.priceGHS)}
                </span>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center border border-border">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  aria-label="Decrease quantity"
                  className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  aria-label="Increase quantity"
                  className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Line total */}
              <div className="text-right min-w-[75px]">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground block sm:hidden">Total</span>
                <span className="font-sans font-bold text-sm text-foreground">
                  {formatGHS(item.product.priceGHS * item.quantity)}
                </span>
              </div>

              {/* Remove button */}
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label="Remove item"
                className="text-muted-foreground hover:text-destructive transition-colors p-1 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
