import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const ctaButton = defineType({
  name: "ctaButton",
  title: "Buton (CTA)",
  type: "object",
  icon: icons.link,
  fields: [
    defineField({
      name: "label",
      title: "Text buton",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description:
        "Poți folosi o rută internă (ex: /programare) sau un link extern complet (ex: https://wa.me/...).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "style",
      title: "Aspect",
      type: "string",
      options: {
        list: [
          { title: "Principal (plin)", value: "primary" },
          { title: "Secundar (contur)", value: "secondary" },
        ],
        layout: "radio",
      },
      initialValue: "primary",
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});
