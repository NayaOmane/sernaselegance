import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "2iuuv7gl",
  dataset: "production",
  apiVersion: "2025-02-19",
  perspective: "published",
  useCdn: false,
});

export interface SanityCatalogProduct {
  productId: string;
  name: string;
  category: string;
  unitPricePesewas: number;
  description: string;
  featureBullets: string[];
  colours: { name: string; swatchHex: string; availability: "in_stock" | "preorder" }[];
  imageUrl: string;
  isNewArrival: boolean;
  isTrending: boolean;
  sortOrder: number;
}

const PRODUCT_QUERY = `*[_type == "product" && defined(productId)] | order(sortOrder asc) {
  productId,
  name,
  category,
  unitPricePesewas,
  description,
  featureBullets,
  colours[]{name, swatchHex, availability},
  "imageUrl": images[0].asset->url,
  isNewArrival,
  isTrending,
  sortOrder
}`;

export async function fetchSanityCatalog(): Promise<SanityCatalogProduct[]> {
  const documents = await client.fetch<SanityCatalogProduct[]>(PRODUCT_QUERY);
  if (!Array.isArray(documents) || documents.length === 0) {
    throw new Error("Sanity returned an empty product catalog.");
  }

  for (const product of documents) {
    if (
      !product.productId ||
      !product.name ||
      !product.category ||
      !product.imageUrl ||
      !Number.isInteger(product.unitPricePesewas) ||
      product.unitPricePesewas <= 0 ||
      !Array.isArray(product.colours) ||
      product.colours.length === 0 ||
      product.colours.some((colour) => !colour.name || !/^#[0-9a-fA-F]{6}$/.test(colour.swatchHex) || !["in_stock", "preorder"].includes(colour.availability))
    ) {
      throw new Error("A published Sanity product is missing required storefront data.");
    }
  }

  return documents;
}
