import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const legalPage = defineType({
  name: "legalPage",
  title: "Pagină legală",
  type: "document",
  icon: icons["document-text"],
  description:
    "Conținutul acestor pagini este un MODEL orientativ și trebuie verificat/completat de administrator sau de un consultant juridic înainte de lansare.",
  fields: [
    defineField({
      name: "title",
      title: "Titlu pagină",
      type: "string",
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
      name: "lastUpdated",
      title: "Data ultimei actualizări",
      type: "date",
    }),
    defineField({
      name: "isModelContent",
      title: "Conținut model (de verificat juridic)",
      type: "boolean",
      initialValue: true,
      description:
        "Se afișează o avertizare discretă până când administratorul confirmă că textul a fost verificat.",
    }),
    defineField({
      name: "body",
      title: "Conținut",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", isModel: "isModelContent" },
    prepare({ title, isModel }) {
      return { title: isModel ? `${title} (model)` : title };
    },
  },
});
