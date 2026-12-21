import { Link } from "react-router-dom";
import { ProductPrice } from "./ProductPrice";
import { productSizes, sizeSystem } from "../../../functions/lib/product-sizing.js";
import { type Product, isColorInStock } from "@/lib/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group grid grid-cols-1 grid-rows-[subgrid] row-span-4 gap-y-0 min-w-0">
      {/* Product Image Link */}
      <Link
        to={`/collection/${product.id}`}
        className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden bg-[#F1ECE3] block focus-visible:ring-2 focus-visible:ring-accent outline-none"
      >
        {product.isSoldOut && <span className="absolute left-3 top-3 z-10 bg-foreground px-3 py-1 text-xs font-semibold uppercase text-background">Sold out</span>}
        <img
          src={product.image}
          alt={product.name}
          width={1000}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      {/* Header Info */}
      <div className="mt-2.5 sm:mt-4 flex flex-col sm:flex-wrap sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-x-3">
        <div className="min-w-0 max-w-full">
          <p className="font-sans text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-muted-foreground truncate">
            {product.category}
          </p>
          <Link to={`/collection/${product.id}`} className="block min-w-0 hover:text-accent transition-colors">
            <h3 className="mt-0.5 sm:mt-1 font-sans font-semibold text-xs sm:text-base uppercase tracking-tight text-foreground truncate">
              {product.name}
            </h3>
          </Link>
        </div>
        <span className="max-w-full font-sans text-xs sm:text-sm font-semibold tracking-tight text-foreground">
          <ProductPrice product={product} />
        </span>
      </div>

      {/* Colours & Sizing */}
      <div className="mt-2 sm:mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="hidden sm:inline uppercase tracking-[0.16em]">Colours</span>
          <span className="flex flex-wrap items-center gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={`${c.name} (${isColorInStock(product.id, c.name, product.colors) ? "In Stock" : "Pre-Order"})`}
                className="h-3 w-3 rounded-full border border-border cursor-help"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </span>
        </div>
        <span className="border border-border px-1.5 sm:px-2 py-0.5 uppercase tracking-[0.12em] sm:tracking-[0.16em] max-w-full">
          {sizeSystem(product.category) === "one" ? "One Size" : sizeSystem(product.category) === "eu" && !product.sizes?.length ? "EU 37–45" : productSizes(product).join(", ")}
        </span>
      </div>

      {/* Action Button */}
      <Link
        to={`/collection/${product.id}`}
        className="mt-3 sm:mt-5 inline-flex items-center justify-center border border-foreground bg-foreground px-3 py-2.5 sm:px-5 sm:py-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] text-background transition-colors hover:bg-accent hover:border-accent text-center"
      >
        {product.isSoldOut ? "View Product" : "Select Size & Buy"}
      </Link>
    </article>
  );
}
