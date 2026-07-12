import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const navigation = defineType({
  name: "navigation",
  title: "Meniu de navigare",
  type: "document",
  icon: icons.menu,
  fields: [
    defineField({
      name: "links",
      title: "Linkuri meniu",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "navLink",
          fields: [
            defineField({
              name: "label",
              title: "Text afișat",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "href",
              title: "Link (rută internă)",
              type: "string",
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
      initialValue: [
        { label: "Servicii", href: "/servicii" },
        { label: "Cursuri", href: "/cursuri" },
        { label: "Portofoliu", href: "/portofoliu" },
        { label: "Despre", href: "/despre" },
        { label: "Contact", href: "/contact" },
      ],
    }),
    defineField({
      name: "primaryCtaLabel",
      title: "Text buton principal din meniu",
      type: "string",
      initialValue: "Programează-te",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Meniu de navigare" };
    },
  },
});
