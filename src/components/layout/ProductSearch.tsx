import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useProductCatalog } from "@/context/ProductCatalogContext";
import { searchProducts } from "@/lib/productSearch";
import { formatGHS } from "@/lib/utils";
import { isColorInStock } from "@/lib/products";

export function ProductSearch({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const { products, newPieces } = useProductCatalog();
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(
    () => searchProducts([...products, ...newPieces], query),
    [products, newPieces, query],
  );
  const suggestions = useMemo(
    () =>
      [...products, ...newPieces]
        .filter((product) => product.isTrending && !product.isSoldOut)
        .slice(0, 5),
    [products, newPieces],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      document.getElementById("product-search-trigger")?.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      id="product-search-dialog"
      aria-labelledby="product-search-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-x-0 top-0 bottom-auto m-0 mx-auto max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/55 sm:top-[10vh]"
    >
      <div className="p-5 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            id="product-search-title"
            className="font-sans text-lg font-bold uppercase tracking-tight"
          >
            Search Sernas
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center border border-border hover:border-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!query.trim()) return;
            navigate(`/search?${new URLSearchParams({ q: query.trim() })}`);
            onClose();
          }}
          className="flex items-center gap-3 border border-border px-3 focus-within:border-foreground"
        >
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search products"
            placeholder="Search by name, category or colour"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setExpanded(false);
            }}
            className="min-w-0 flex-1 bg-transparent py-3 text-[16px] outline-none"
          />
        </form>
        {!query.trim() ? (
          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Explore
            </p>
            <div className="flex flex-wrap gap-2">
              {["Loafers", "Heels", "Bags", "Apparel", "Slides"].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="border border-border px-3 py-2 text-xs hover:border-foreground"
                >
                  {term}
                </button>
              ))}
            </div>
            {suggestions.length > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Trending products
                </p>
                <ul className="divide-y divide-border">
                  {suggestions.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => setQuery(product.name)}
                        className="flex w-full items-center gap-3 py-2 text-left hover:text-accent"
                      >
                        <img
                          src={product.image}
                          alt=""
                          loading="lazy"
                          className="h-10 w-9 bg-secondary object-cover"
                        />
                        <span className="text-sm font-medium">{product.name}</span>
                        <Search
                          className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5">
            <p role="status" className="mb-3 text-xs text-muted-foreground">
              {results.length
                ? `${results.length} product${results.length === 1 ? "" : "s"} found`
                : "No products found"}
            </p>
            {!results.length && (
              <p className="py-4 text-sm text-muted-foreground">
                Try a different name, category or colour.
              </p>
            )}
            <Link
              to={`/search?${new URLSearchParams({ q: query.trim() })}`}
              onClick={onClose}
              className="mb-2 inline-block font-sans text-sm font-semibold underline underline-offset-4 hover:text-accent"
            >
              View search results and filters
            </Link>
            <ul className="divide-y divide-border">
              {(expanded ? results : results.slice(0, 8)).map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/collection/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 py-3 hover:text-accent"
                  >
                    <img
                      src={product.image}
                      alt=""
                      loading="lazy"
                      className="h-16 w-14 shrink-0 bg-secondary object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{product.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {product.category}
                      </span>
                      {product.isSoldOut ? (
                        <span className="block text-xs font-semibold text-red-600">Sold out</span>
                      ) : (
                        <span className="block text-xs text-muted-foreground">
                          {product.colors.some((color) =>
                            isColorInStock(product.id, color.name, product.colors),
                          )
                            ? "In stock"
                            : "Pre-order"}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 text-xs font-semibold">
                      {formatGHS(product.priceGHS)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {!expanded && results.length > 8 && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="mt-4 w-full border border-border py-2 text-sm font-semibold hover:border-foreground"
              >
                Show all {results.length} results
              </button>
            )}
          </div>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
