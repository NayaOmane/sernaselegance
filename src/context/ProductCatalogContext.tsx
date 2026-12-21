import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  PRODUCTS as fallbackProducts,
  type Product,
} from "@/lib/products";
import { fetchSanityCatalog } from "@/lib/sanityCatalog";

interface ProductCatalogValue {
  products: Product[];
  newPieces: Product[];
  newArrivals: Product[];
}

// Placeholder New Pieces must never reappear while Sanity is loading or unavailable.
const fallbackCatalog = [...fallbackProducts];

const ProductCatalogContext = createContext<ProductCatalogValue>({
  products: fallbackProducts,
  newPieces: [],
  newArrivals: fallbackProducts.filter((product) => product.isNewArrival),
});

export function ProductCatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Product[]>(fallbackCatalog);

  useEffect(() => {
    let active = true;

    fetchSanityCatalog()
      .then((documents) => {
        const updatedProducts = documents.map((document) => ({
          id: document.productId,
          name: document.name,
          category: document.category,
          sizes: document.sizes,
          priceGHS: document.unitPricePesewas / 100,
          originalPriceGHS: Number.isSafeInteger(document.originalPricePesewas) &&
            document.originalPricePesewas! > document.unitPricePesewas && document.originalPricePesewas! <= 100000000
            ? document.originalPricePesewas! / 100 : undefined,
          image: document.imageUrl,
          colors: document.colours.map((colour) => ({
            name: colour.name,
            hex: colour.swatchHex,
            availability: colour.availability,
            sizes: colour.sizes,
          })),
          details: {
            description: document.description,
            bullets: document.featureBullets || [],
          },
          isSoldOut: Boolean(document.isSoldOut),
          isNewArrival: Boolean(document.isNewArrival),
          isTrending: Boolean(document.isTrending),
        }));

        if (active) setCatalog(updatedProducts);
      })
      .catch((error: unknown) => {
        console.error("Could not load the published Sanity catalog; using the bundled catalog.", error);
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => {
    const products = catalog.filter((product) => product.category !== "New Piece");
    const newPieces = catalog.filter((product) => product.category === "New Piece");
    return {
      products,
      newPieces,
      newArrivals: products.filter((product) => product.isNewArrival),
    };
  }, [catalog]);

  return <ProductCatalogContext.Provider value={value}>{children}</ProductCatalogContext.Provider>;
}

export function useProductCatalog() {
  return useContext(ProductCatalogContext);
}
