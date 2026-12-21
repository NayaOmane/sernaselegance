import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { ProductCard } from "@/components/product/ProductCard";
import { searchProducts } from "@/lib/productSearch";
import { BRAND_NAME } from "@/lib/constants";
import { productSizes, variantSizes } from "../../functions/lib/product-sizing.js";

export function SearchPage() {
  const { products, newPieces } = useProductCatalog();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const color = params.get("color") || "";
  const size = params.get("size") || "";
  const min = params.get("min") || "";
  const max = params.get("max") || "";

  useEffect(() => {
    document.title = `Search — ${BRAND_NAME}`;
  }, []);

  const catalog = useMemo(() => [...products, ...newPieces], [products, newPieces]);
  const categories = useMemo(() => [...new Set(catalog.map((p) => p.category))].sort(), [catalog]);
  const colors = useMemo(
    () => [...new Set(catalog.flatMap((p) => p.colors.map((c) => c.name)))].sort(),
    [catalog],
  );
  const sizes = useMemo(
    () => [...new Set(catalog.flatMap((p) => productSizes(p) as number[]))].sort((a, b) => a - b),
    [catalog],
  );

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const results = useMemo(() => {
    const candidates = query.trim() ? searchProducts(catalog, query) : [...catalog];
    return candidates.filter((p) => {
      if (category && p.category !== category) return false;
      const matchingColors = color ? p.colors.filter((c) => c.name === color) : p.colors;
      if (color && !matchingColors.length) return false;
      if (size) {
        const wanted = Number(size);
        const matches = matchingColors.length
          ? matchingColors.some((c) => (variantSizes(p, c.name) as number[]).includes(wanted))
          : (productSizes(p) as number[]).includes(wanted);
        if (!matches) return false;
      }
      if (min && Number.isFinite(Number(min)) && p.priceGHS < Number(min)) return false;
      if (max && Number.isFinite(Number(max)) && p.priceGHS > Number(max)) return false;
      return true;
    });
  }, [catalog, query, category, color, size, min, max]);

  const hasFilters = Boolean(category || color || size || min || max);
  const fieldClass =
    "w-full min-w-0 border border-border bg-background px-3 py-2.5 text-[16px] text-foreground focus:border-foreground";
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{BRAND_NAME}</p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
        Search products
      </h1>
      <label className="mt-6 block max-w-2xl">
        <span className="sr-only">Search by name, category or colour</span>
        <input
          type="search"
          value={query}
          onChange={(e) => update("q", e.target.value)}
          placeholder="Search by name, category or colour"
          className={fieldClass}
        />
      </label>
      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside aria-label="Search filters" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold uppercase tracking-wider">Filters</h2>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setParams(query ? { q: query } : {}, { replace: true })}
                className="text-xs underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
          </div>
          <label className="block space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Category</span>
            <select
              className={fieldClass}
              value={category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Colour</span>
            <select
              className={fieldClass}
              value={color}
              onChange={(e) => update("color", e.target.value)}
            >
              <option value="">All colours</option>
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider">Size</span>
            <select
              className={fieldClass}
              value={size}
              onChange={(e) => update("size", e.target.value)}
            >
              <option value="">All sizes</option>
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s === 0 ? "One Size" : s >= 35 ? `EU ${s}` : `Size ${s}`}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="mb-1 text-xs font-semibold uppercase tracking-wider">
              Price (GHS)
            </legend>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                aria-label="Minimum price in GHS"
                placeholder="Min"
                value={min}
                onChange={(e) => update("min", e.target.value)}
                className={fieldClass}
              />
              <input
                type="number"
                min="0"
                aria-label="Maximum price in GHS"
                placeholder="Max"
                value={max}
                onChange={(e) => update("max", e.target.value)}
                className={fieldClass}
              />
            </div>
          </fieldset>
        </aside>
        <section aria-label="Search results">
          <p role="status" className="mb-5 text-sm text-muted-foreground">
            {results.length} product{results.length === 1 ? "" : "s"} found
          </p>
          {results.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 xl:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-border p-6">
              <p className="font-semibold">No matching products</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search or clear your filters.
              </p>
              <Link
                to="/collection"
                className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Browse collection
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
