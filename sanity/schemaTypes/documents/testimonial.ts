import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  icon: icons.comment,
  fields: [
    defineField({
      name: "clientName",
      title: "Nume client(ă)",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "quote",
      title: "Testimonial",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "rating",
      title: "Rating (1-5)",
      type: "number",
      options: { list: [1, 2, 3, 4, 5] },
      initialValue: 5,
    }),
    defineField({
      name: "context",
      title: "Context",
      type: "string",
      description: "Ex: „Machiaj de mireasă”, „Curs de automachiaj”.",
    }),
    defineField({
      name: "photo",
      title: "Fotografie (opțional)",
      type: "figure",
    }),
    defineField({
      name: "isDemoContent",
      title: "Conținut demonstrativ",
      type: "boolean",
      description:
        "Bifează dacă acesta este un testimonial exemplu, care trebuie înlocuit cu unul real înainte de lansare. Este marcat vizual în site.",
      initialValue: true,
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
    select: { title: "clientName", subtitle: "quote", media: "photo.image", demo: "isDemoContent" },
    prepare({ title, subtitle, media, demo }) {
      return {
        title: demo ? `${title} (demonstrativ)` : title,
        subtitle,
        media,
      };
    },
  },
});
