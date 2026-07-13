import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const course = defineType({
  name: "course",
  title: "Curs",
  type: "document",
  icon: icons.book,
  groups: [
    { name: "prezentare", title: "Prezentare", default: true },
    { name: "pret", title: "Preț și format" },
    { name: "programa", title: "Programă" },
    { name: "inclus", title: "Ce este inclus" },
    { name: "media", title: "Media" },
    { name: "locuri", title: "Locuri și status" },
    { name: "afisare", title: "Afișare" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Titlu curs",
      type: "string",
      group: "prezentare",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (adresa URL)",
      type: "slug",
      group: "prezentare",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitlu",
      type: "string",
      group: "prezentare",
      description: "O frază scurtă, elegantă, sub titlul cursului.",
    }),
    defineField({
      name: "shortDescription",
      title: "Descriere scurtă",
      type: "text",
      rows: 2,
      group: "prezentare",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "fullDescription",
      title: "Descriere completă",
      type: "array",
      group: "prezentare",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "price",
      title: "Preț",
      type: "number",
      group: "pret",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "promoPrice",
      title: "Preț promoțional (opțional)",
      type: "number",
      group: "pret",
      description: "Dacă este completat, se afișează tăiat prețul întreg și acesta ca preț nou.",
    }),
    defineField({
      name: "currency",
      title: "Monedă",
      type: "string",
      group: "pret",
      initialValue: "lei",
      options: { list: ["lei", "RON", "EUR"] },
    }),
    defineField({
      name: "duration",
      title: "Durată",
      type: "string",
      group: "pret",
      description: "Ex: „6 ore” sau „două săptămâni, luni–vineri”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "string",
      group: "pret",
      description: "Ex: „Individual”, „Grup restrâns (max. 4 persoane)”, „1 la 1”.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "level",
      title: "Nivel",
      type: "string",
      group: "pret",
      options: {
        list: [
          { title: "Începător", value: "incepator" },
          { title: "Intermediar", value: "intermediar" },
          { title: "Avansat", value: "avansat" },
          { title: "Toate nivelurile", value: "toate" },
        ],
      },
      initialValue: "toate",
    }),
    defineField({
      name: "curriculum",
      title: "Module ale programei",
      type: "array",
      group: "programa",
      of: [
        defineArrayMember({
          type: "object",
          name: "module",
          fields: [
            defineField({
              name: "title",
              title: "Titlu modul",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({ name: "description", title: "Descriere modul", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
      description: "Poți schimba ordinea modulelor trăgându-le de mânerul din stânga fiecăruia.",
    }),
    defineField({
      name: "benefits",
      title: "Beneficii",
      type: "array",
      group: "inclus",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "included",
      title: "Ce este inclus",
      type: "array",
      group: "inclus",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "kitItems",
      title: "Produse / kit incluse",
      type: "array",
      group: "inclus",
      of: [defineArrayMember({ type: "string" })],
      description: "Lasă gol dacă acest curs nu include kit sau produse.",
    }),
    defineField({
      name: "requirements",
      title: "Cerințe pentru cursantă",
      type: "array",
      group: "inclus",
      of: [defineArrayMember({ type: "string" })],
      description: "Ex: „Fără experiență necesară”, „Trusă proprie de bază”.",
    }),
    defineField({
      name: "mainImage",
      title: "Fotografie principală",
      type: "figure",
      group: "media",
      description:
        "Folosită și ca poster pentru video, cât timp acesta se încarcă. Recomandat: minimum 1600×2000 px.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "video",
      title: "Video (opțional, MP4)",
      type: "file",
      group: "media",
      options: { accept: "video/mp4" },
      description:
        "Un scurt video demonstrativ al cursului. Recomandat: MP4 H.264, 8–15 secunde, fără sunet.",
    }),
    defineField({
      name: "gallery",
      title: "Galerie foto",
      type: "array",
      group: "media",
      of: [defineArrayMember({ type: "figure" })],
      description: "Poți schimba ordinea trăgând fotografiile de mânerul din stânga fiecăreia.",
    }),
    defineField({
      name: "totalSeats",
      title: "Număr total de locuri",
      type: "number",
      group: "locuri",
    }),
    defineField({
      name: "availableSeats",
      title: "Locuri disponibile în prezent",
      type: "number",
      group: "locuri",
      description: "Actualizează acest număr pe măsură ce se fac înscrieri.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { status?: string } | undefined;
          if (doc?.status === "disponibil" && value === 0) {
            return "Statutul este „Disponibil”, dar locurile disponibile sunt 0 — schimbă statutul (ex. „Grupă completă”) sau actualizează numărul de locuri.";
          }
          return true;
        }),
    }),
    defineField({
      name: "nextStartDate",
      title: "Data următoare de start",
      type: "date",
      group: "locuri",
    }),
    defineField({
      name: "status",
      title: "Statut",
      type: "string",
      group: "locuri",
      options: {
        list: [
          { title: "Disponibil", value: "disponibil" },
          { title: "Locuri limitate", value: "locuri_limitate" },
          { title: "Grupă completă", value: "grupa_completa" },
          { title: "În pregătire", value: "in_pregatire" },
          { title: "Indisponibil", value: "indisponibil" },
        ],
        layout: "radio",
      },
      initialValue: "disponibil",
      description:
        "Dacă alegi „Grupă completă”, butonul de înscriere de pe site oferă automat lista de așteptare în loc de înscriere directă. Dacă alegi „În pregătire”, site-ul nu afirmă nicăieri că acest curs este acreditat.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ctaLabel",
      title: "Text buton de acțiune (opțional)",
      type: "string",
      group: "locuri",
      description:
        "Lasă gol pentru textul recomandat automat, în funcție de statut (ex. „Solicită înscrierea” sau „Intră pe lista de așteptare”).",
    }),
    defineField({
      name: "testimonial",
      title: "Testimonial asociat",
      type: "reference",
      to: [{ type: "testimonial" }],
      group: "locuri",
    }),
    defineField({
      name: "order",
      title: "Ordine afișare",
      type: "number",
      group: "afisare",
      initialValue: 0,
    }),
    defineField({
      name: "featured",
      title: "Curs evidențiat",
      type: "boolean",
      group: "afisare",
      initialValue: false,
    }),
    defineField({
      name: "active",
      title: "Activ (vizibil pe site)",
      type: "boolean",
      group: "afisare",
      initialValue: true,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Ordine afișare",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      status: "status",
      price: "price",
      currency: "currency",
      availableSeats: "availableSeats",
      media: "mainImage.image",
      active: "active",
      featured: "featured",
    },
    prepare({ title, status, price, currency, availableSeats, media, active, featured }) {
      const statusLabels: Record<string, string> = {
        disponibil: "Disponibil",
        locuri_limitate: "Locuri limitate",
        grupa_completa: "Grupă completă",
        in_pregatire: "În pregătire",
        indisponibil: "Indisponibil",
      };
      const bits = [
        price ? `${price} ${currency ?? "lei"}` : "fără preț",
        statusLabels[status] ?? status,
        typeof availableSeats === "number" ? `${availableSeats} locuri` : null,
        active === false ? "inactiv" : "activ",
        featured ? "evidențiat" : null,
      ].filter(Boolean);
      return {
        title: active === false ? `${title} (inactiv)` : title,
        subtitle: bits.join(" · "),
        media,
      };
    },
  },
});
