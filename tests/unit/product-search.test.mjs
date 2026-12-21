import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../../src/lib/productSearch.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { searchProducts } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
);

const products = [
  { id: "1", name: "The Verona", category: "Chunky Loafers", colors: [{ name: "Obsidian" }] },
  { id: "2", name: "The Zara", category: "Heels", colors: [{ name: "Black" }] },
  { id: "3", name: "The Loafers", category: "Shoes", colors: [{ name: "Brown" }], isSoldOut: true },
];

test("matches typos and transposed letters across names, categories and colours", () => {
  assert.deepEqual(
    searchProducts(products, "verona loafres").map((p) => p.id),
    ["1"],
  );
  assert.deepEqual(
    searchProducts(products, "zraa").map((p) => p.id),
    ["2"],
  );
  assert.deepEqual(
    searchProducts(products, "blakc heels").map((p) => p.id),
    ["2"],
  );
});

test("ranks exact matches ahead of fuzzy matches and preserves partial searches", () => {
  assert.deepEqual(
    searchProducts(products, "loafers").map((p) => p.id),
    ["1", "3"],
  );
  assert.deepEqual(
    searchProducts(products, "ver").map((p) => p.id),
    ["1"],
  );
  assert.deepEqual(
    searchProducts(products, "black").map((p) => p.id),
    ["1", "2"],
  );
  assert.deepEqual(searchProducts(products, ""), []);
  assert.deepEqual(searchProducts(products, "xyz"), []);
});
