import { Clock, CheckCircle2 } from "lucide-react";
import { type ProductColor, isColorInStock } from "@/lib/products";

interface ColorSelectorProps {
  productId?: string;
  colors: ProductColor[];
  selectedColor: string;
  onSelectColor: (colorName: string) => void;
  error?: string;
}

export function ColorSelector({
  productId = "",
  colors,
  selectedColor,
  onSelectColor,
  error,
}: ColorSelectorProps) {
  const isCurrentColorInStock = selectedColor
    ? isColorInStock(productId, selectedColor, colors)
    : true;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
          Colour:{" "}
          <span className="font-normal text-muted-foreground ml-1">
            {selectedColor || "Select colour"}
          </span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {colors.map((c) => {
          const isSelected = selectedColor === c.name;
          const inStock = isColorInStock(productId, c.name, colors);

          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectColor(c.name)}
              className={`inline-flex items-center gap-2 border px-3.5 py-2.5 text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-foreground bg-secondary/80 font-bold text-foreground ring-1 ring-foreground shadow-xs"
                  : "border-border/80 bg-background text-foreground/80 hover:border-foreground/50 hover:bg-secondary/40"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/20 shadow-xs shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <span>{c.name}</span>
              {!inStock && (
                <span className="text-[9px] font-extrabold uppercase tracking-tight text-amber-700 bg-amber-100/80 dark:bg-amber-900/60 dark:text-amber-300 px-1 py-0.2 rounded-xs">
                  Pre-Order
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Availability Notice */}
      {selectedColor && !isCurrentColorInStock ? (
        <div className="flex items-start gap-2.5 bg-amber-500/10 border border-amber-500/30 p-3 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold uppercase tracking-wider">
              {selectedColor} is Available on Pre-Order
            </p>
            <p className="mt-0.5 text-foreground/80 dark:text-foreground/75">
              Handcrafted in small batches with an estimated delivery timeline of{" "}
              <span className="font-bold text-foreground">8 – 12 weeks</span> after order confirmation.
              {productId?.toLowerCase() === "artemisia"
                ? " (Note: Obsidian Black, Burgundy, and Brown are available in stock for immediate dispatch)."
                : " (Black is available in stock for immediate 24–48h courier dispatch)."}
            </p>
          </div>
        </div>
      ) : selectedColor && isCurrentColorInStock ? (
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-[11px] text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            <span className="font-semibold">{selectedColor}</span> is in stock and ready for immediate courier dispatch across all 16 regions (24–48h).
          </span>
        </div>
      ) : null}

      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
