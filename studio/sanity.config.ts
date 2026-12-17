import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
import { InventoryAction } from "./InventoryAction";

export default defineConfig({
  name: "sernas-elegance",
  title: "Sernas Elegance Catalog",
  projectId: "2iuuv7gl",
  dataset: "production",
  plugins: [structureTool()],
  document: {
    actions: (previous, context) => context.schemaType === "product"
      ? [...previous, InventoryAction]
      : previous,
  },
  schema: { types: schemaTypes },
});
