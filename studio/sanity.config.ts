import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "sernas-elegance",
  title: "Sernas Elegance Catalog",
  projectId: "2iuuv7gl",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
