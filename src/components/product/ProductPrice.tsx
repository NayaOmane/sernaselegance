import type { Product } from "@/lib/products";
import { formatGHS } from "@/lib/utils";

export function ProductPrice({ product }: { product: Pick<Product, "priceGHS" | "originalPriceGHS"> }) {
  const original = product.originalPriceGHS;
  return (
    <span className="relative inline-flex max-w-full flex-wrap items-baseline gap-x-2">
      <span>{formatGHS(product.priceGHS)}</span>
      {original !== undefined && Number.isFinite(original) && original > product.priceGHS && (
        <span className="text-xs font-normal text-muted-foreground">
          <span className="sr-only">Original price </span><s>{formatGHS(original)}</s>
        </span>
      )}
    </span>
  );
}
