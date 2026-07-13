import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const portfolioItem = defineType({
  name: "portfolioItem",
  title: "Lucrare portofoliu",
  type: "document",
  icon: icons.images,
  groups: [
    { name: "content", title: "Conținut", default: true },
    { name: "media", title: "Fotografii" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titlu",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categorie",
      type: "reference",
      to: [{ type: "portfolioCategory" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "makeupType",
      title: "Tip machiaj",
      type: "string",
      group: "content",
      description: "Ex: „Machiaj de mireasă”, „Glam de seară”.",
    }),
    defineField({
      name: "description",
      title: "Descriere",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "photographer",
      title: "Fotograf",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "model",
      title: "Model",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "date",
      title: "Dată",
      type: "date",
      group: "content",
    }),
    defineField({
      name: "order",
      title: "Ordine afișare",
      type: "number",
      group: "content",
      initialValue: 0,
    }),
    defineField({
      name: "featured",
      title: "Imagine evidențiată",
      type: "boolean",
      group: "content",
      description: "Se afișează în galeria selectată de pe homepage.",
      initialValue: false,
    }),
    defineField({
      name: "active",
      title: "Activ (vizibil în portofoliu)",
      type: "boolean",
      group: "content",
      initialValue: true,
    }),
    defineField({
      name: "mainImage",
      title: "Fotografie principală",
      type: "figure",
      group: "media",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "video",
      title: "Video (opțional, MP4)",
      type: "file",
      group: "media",
      options: { accept: "video/mp4" },
    }),
    defineField({
      name: "additionalImages",
      title: "Fotografii suplimentare",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "figure" })],
    }),
  ],
  orderings: [
    { title: "Ordine afișare", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Dată, cele mai noi", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category.title",
      media: "mainImage.image",
      active: "active",
    },
    prepare({ title, subtitle, media, active }) {
      return {
        title: active === false ? `${title} (inactiv)` : title,
        subtitle,
        media,
      };
    },
  },
});
