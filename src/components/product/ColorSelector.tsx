import { type ProductColor } from "@/lib/products";

interface ColorSelectorProps {
  colors: ProductColor[];
  selectedColor: string;
  onSelectColor: (colorName: string) => void;
  error?: string;
}

export function ColorSelector({
  colors,
  selectedColor,
  onSelectColor,
  error,
}: ColorSelectorProps) {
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

          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelectColor(c.name)}
              className={`inline-flex max-w-full items-center gap-2 border px-3.5 py-2.5 text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-foreground bg-secondary/80 font-bold text-foreground ring-1 ring-foreground shadow-xs"
                  : "border-border/80 bg-background text-foreground/80 hover:border-foreground/50 hover:bg-secondary/40"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/20 shadow-xs shrink-0"
                style={{ backgroundColor: c.hex }}
              />
              <span className="min-w-0 [overflow-wrap:anywhere]">{c.name}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
