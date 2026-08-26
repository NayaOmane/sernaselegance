import { formatGHS, type Product } from "@/lib/lookbook";

export function ProductCard({
  product,
  onRequest,
}: {
  product: Product;
  onRequest: (p: Product) => void;
}) {
  return (
    <article className="group grid grid-rows-[subgrid] row-span-4 gap-y-0">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1ECE3]">
        <img
          src={product.image}
          alt={product.name}
          width={1000}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {product.category}
          </p>
          <h3 className="mt-1 font-sans font-semibold text-sm sm:text-base uppercase tracking-tight text-foreground">
            {product.name}
          </h3>
        </div>
        <span className="shrink-0 font-sans text-sm font-semibold tracking-tight text-foreground">
          {formatGHS(product.priceGHS)}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-[0.16em]">Colours</span>
          <span className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3 w-3 rounded-full border border-border"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </span>
        </div>
        <span className="border border-border px-2 py-0.5 uppercase tracking-[0.16em]">
          EU 40–46
        </span>
      </div>

      <button
        onClick={() => onRequest(product)}
        className="mt-5 inline-flex items-center justify-center border border-foreground bg-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent"
      >
        Request Nationwide Delivery
      </button>
    </article>
  );
}
