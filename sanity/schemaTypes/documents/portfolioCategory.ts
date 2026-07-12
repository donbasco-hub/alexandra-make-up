import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const portfolioCategory = defineType({
  name: "portfolioCategory",
  title: "Categorie portofoliu",
  type: "document",
  icon: icons.tag,
  fields: [
    defineField({
      name: "title",
      title: "Denumire categorie",
      type: "string",
      description: "Ex: Mireasă, Soft Glam, Glam, Editorial.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Ordine afișare",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    { title: "Ordine afișare", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title" },
  },
});
