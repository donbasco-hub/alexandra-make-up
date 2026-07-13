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
      name: "orientation",
      title: "Orientare recomandată",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Verticală (portret)", value: "portret" },
          { title: "Orizontală (peisaj)", value: "peisaj" },
          { title: "Pătrată", value: "patrata" },
        ],
        layout: "radio",
      },
      initialValue: "portret",
      description: "Ajută la alegerea unei fotografii cu încadrarea potrivită pentru portofoliu.",
    }),
    defineField({
      name: "mainImage",
      title: "Fotografie principală",
      type: "figure",
      group: "media",
      description: "Recomandat: minimum 1200×1500 px pentru orientare verticală.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "video",
      title: "Video (opțional, MP4)",
      type: "file",
      group: "media",
      options: { accept: "video/mp4" },
      description:
        "Video recomandat: MP4 H.264, sub 15 secunde, fără sunet. Fotografia principală este folosită automat ca poster.",
    }),
    defineField({
      name: "additionalImages",
      title: "Galerie suplimentară",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "figure" })],
      description: "Poți schimba ordinea trăgând fotografiile de mânerul din stânga fiecăreia.",
    }),
  ],
  orderings: [
    { title: "Ordine afișare", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    { title: "Dată, cele mai noi", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title",
      category: "category.title",
      media: "mainImage.image",
      active: "active",
      featured: "featured",
      order: "order",
    },
    prepare({ title, category, media, active, featured, order }) {
      const bits = [
        category,
        active === false ? "inactivă" : "activă",
        featured ? "evidențiată" : null,
        `#${order ?? 0}`,
      ].filter(Boolean);
      return {
        title: active === false ? `${title} (inactivă)` : title,
        subtitle: bits.join(" · "),
        media,
      };
    },
  },
});
