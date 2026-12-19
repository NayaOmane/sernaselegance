import { defineArrayMember, defineField, defineType } from "sanity";

const existingCategories = ["Mary Jane Platform Loafers", "Flat Sole Loafers", "Chunky Loafers", "Extra Chunky Loafers", "New Piece"];
const upcomingCategories = ["Heels", "Bags", "Apparel"];
const categories = [...existingCategories, ...upcomingCategories];

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [
    { name: "details", title: "Product details", default: true },
    { name: "media", title: "Images" },
    { name: "merchandising", title: "Storefront placement" },
  ],
  orderings: [
    { title: "Name", name: "nameAsc", by: [{ field: "name", direction: "asc" }] },
    { title: "Storefront order", name: "sortOrderAsc", by: [{ field: "sortOrder", direction: "asc" }] },
  ],
  fields: [
    defineField({ name: "productId", title: "Permanent product ID", type: "string", group: "details", description: "Stable ID used by the storefront and checkout. Set once; do not change after publishing.", validation: (rule) => rule.required().regex(/^[a-z0-9-]+$/) }),
    defineField({ name: "name", title: "Product name", type: "string", group: "details", validation: (rule) => rule.required().min(2).max(100) }),
    defineField({ name: "slug", title: "Product URL", type: "slug", group: "details", options: { source: "productId", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "category", title: "Category", type: "string", group: "details",
      description: "Heels, Bags and Apparel can be prepared as drafts while storefront support is being added.",
      options: { list: categories.map((title) => ({ title, value: title })), layout: "dropdown" },
      validation: (rule) => rule.required().custom((value) =>
        value && upcomingCategories.includes(value)
          ? "Publishing is paused until storefront and checkout support for this category is ready."
          : true
      ),
    }),
    defineField({ name: "unitPricePesewas", title: "Price (pesewas)", type: "number", group: "details", description: "Enter GHS × 100. Example: GHS 400.00 = 40000 pesewas.", validation: (rule) => rule.required().integer().min(1).max(100000000) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5, group: "details", validation: (rule) => rule.required().min(20).max(2000) }),
    defineField({ name: "featureBullets", title: "Product highlights", type: "array", group: "details", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.max(8) }),
    defineField({
      name: "colours", title: "Colour options", type: "array", group: "details",
      of: [defineArrayMember({
        name: "colourVariant", title: "Colour variant", type: "object",
        fields: [
          defineField({ name: "name", title: "Colour name", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "swatchHex", title: "Swatch colour", type: "string", description: "Hex colour such as #121212.", validation: (rule) => rule.required().regex(/^#[0-9a-fA-F]{6}$/) }),
          defineField({ name: "availability", title: "Availability", type: "string", options: { list: [{ title: "In stock", value: "in_stock" }, { title: "Pre-order", value: "preorder" }] }, validation: (rule) => rule.required() }),
        ],
        preview: { select: { title: "name", subtitle: "availability" } },
      })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "images", title: "Product images", type: "array", group: "media", of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string", validation: (rule) => rule.required() })] })], validation: (rule) => rule.required().min(1).max(12) }),
    defineField({ name: "isNewArrival", title: "Show in New Arrivals", type: "boolean", group: "merchandising", initialValue: false }),
    defineField({ name: "isTrending", title: "Show in Trending", type: "boolean", group: "merchandising", initialValue: false }),
    defineField({ name: "sortOrder", title: "Storefront order", type: "number", group: "merchandising", initialValue: 100, validation: (rule) => rule.required().integer().min(0).max(10000) }),
  ],
  preview: { select: { title: "name", subtitle: "category", media: "images.0" } },
});
