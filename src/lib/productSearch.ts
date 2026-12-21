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

// Count adjacent letter swaps as one edit, as in "loafres".
function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

function termScore(term: string, words: string[]): number {
  if (words.includes(term)) return 0;
  if (words.some((word) => word.includes(term))) return 1;
  // Short queries are too ambiguous for fuzzy matching.
  if (term.length < 4 || term.length > 32) return Infinity;
  const limit = term.length >= 8 ? 2 : 1;
  let best = Infinity;
  for (const word of words) {
    if (Math.abs(word.length - term.length) > limit || word.length > 34) continue;
    const distance = editDistance(term, word);
    if (distance <= limit) best = Math.min(best, 1 + distance);
  }
  return best;
}

export function searchProducts(products: Product[], query: string): Product[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products
    .map((product) => {
      const colors = product.colors
        .map((color) => `${color.name} ${colorAliases[normalize(color.name)] || ""}`)
        .join(" ");
      const words = normalize(`${product.name} ${product.category} ${colors}`).split(/\s+/);
      const score = terms.reduce((total, term) => total + termScore(term, words), 0);
      return { product, score };
    })
    .filter(({ score }) => Number.isFinite(score))
    .sort(
      (a, b) =>
        a.score - b.score ||
        Number(Boolean(a.product.isSoldOut)) - Number(Boolean(b.product.isSoldOut)),
    )
    .map(({ product }) => product);
}
