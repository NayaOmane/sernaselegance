import { sizeSystem } from "../../../functions/lib/product-sizing.js";

interface SizeSelectorProps {
  category: string;
  sizes: number[];
  selectedSize: number | null;
  onSelectSize: (size: number) => void;
  error?: string;
}

export function SizeSelector({
  category,
  sizes,
  selectedSize,
  onSelectSize,
  error,
}: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
          {sizeSystem(category) === "one" ? "Size" : sizeSystem(category) === "eu" ? "Size (EU)" : "Size"}
        </label>
        <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
          {sizeSystem(category) === "eu" ? "Standard Fit" : ""}
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelectSize(size)}
              aria-pressed={isSelected}
              className={`min-h-12 border font-sans text-xs font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-foreground bg-foreground text-background font-bold shadow-sm"
                  : "border-border/80 bg-background text-foreground hover:border-foreground/60 hover:bg-secondary/40"
              }`}
            >
              <span className="block">{size === 0 ? "One Size" : size}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
