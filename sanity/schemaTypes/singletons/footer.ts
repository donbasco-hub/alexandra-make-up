import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const footer = defineType({
  name: "footer",
  title: "Subsol (Footer)",
  type: "document",
  icon: icons.edit,
  fields: [
    defineField({
      name: "footerText",
      title: "Text scurt despre studio",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "links",
      title: "Linkuri utile",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "footerLink",
          fields: [
            defineField({
              name: "label",
              title: "Text afișat",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
      initialValue: [
        { label: "Politica de confidențialitate", href: "/politica-de-confidentialitate" },
        { label: "Termeni și condiții", href: "/termeni-si-conditii" },
        { label: "Politica de cookies", href: "/politica-cookies" },
      ],
    }),
    defineField({
      name: "copyrightText",
      title: "Text copyright",
      type: "string",
      initialValue: "© Alexandra Make Up. Toate drepturile rezervate.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Subsol (Footer)" };
    },
  },
});
