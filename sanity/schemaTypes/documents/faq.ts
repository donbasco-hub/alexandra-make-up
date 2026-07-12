import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "Întrebare frecventă",
  type: "document",
  icon: icons["help-circle"],
  fields: [
    defineField({
      name: "question",
      title: "Întrebare",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Răspuns",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categorie",
      type: "string",
      options: {
        list: [
          { title: "General", value: "general" },
          { title: "Servicii de machiaj", value: "servicii" },
          { title: "Cursuri", value: "cursuri" },
          { title: "Programări", value: "programari" },
        ],
      },
      initialValue: "general",
    }),
    defineField({
      name: "order",
      title: "Ordine afișare",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "active",
      title: "Activ (vizibil pe site)",
      type: "boolean",
      initialValue: true,
    }),
  ],
  orderings: [
    { title: "Ordine afișare", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "question", subtitle: "category" },
  },
});
