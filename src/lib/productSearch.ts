import type { Product } from "./products";

const colorAliases: Record<string, string> = {
  obsidian: "black",
  cognac: "brown tan",
  espresso: "brown",
  oxblood: "red burgundy wine",
  bordeaux: "burgundy wine",
  burgundy: "wine red",
  ivory: "white cream",
  charcoal: "grey gray",
  grey: "gray",
  gray: "grey",
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function searchProducts(products: Product[], query: string): Product[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products
    .filter((product) => {
      const colors = product.colors
        .map((color) => `${color.name} ${colorAliases[normalize(color.name)] || ""}`)
        .join(" ");
      const searchable = normalize(`${product.name} ${product.category} ${colors}`);
      return terms.every((term) => searchable.includes(term));
    })
    .sort((a, b) => Number(Boolean(a.isSoldOut)) - Number(Boolean(b.isSoldOut)));
}
