import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const figure = defineType({
  name: "figure",
  title: "Imagine",
  type: "object",
  icon: icons.image,
  fields: [
    defineField({
      name: "image",
      title: "Fotografie",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Text alternativ (accesibilitate)",
      type: "string",
      description:
        "Descrie fotografia pentru persoanele care folosesc cititoare de ecran și pentru SEO. Exemplu: „Machiaj de mireasă natural, ten luminos”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Legendă (opțional)",
      type: "string",
    }),
  ],
  preview: {
    select: { media: "image", title: "alt" },
  },
});
