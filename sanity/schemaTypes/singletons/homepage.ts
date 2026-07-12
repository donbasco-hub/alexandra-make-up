import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const homepage = defineType({
  name: "homepage",
  title: "Pagina principală",
  type: "document",
  icon: icons.home,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "sections", title: "Secțiuni" },
    { name: "beforeAfter", title: "Înainte / după" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // HERO
    defineField({
      name: "heroTitle",
      title: "Titlu principal (hero)",
      type: "string",
      group: "hero",
      initialValue: "Frumusețea ta, pusă în valoare cu precizie.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Subtitlu (hero)",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue:
        "Machiaj profesional și cursuri de make-up într-un studio dedicat eleganței, tehnicii și încrederii în sine.",
    }),
    defineField({
      name: "heroImage",
      title: "Fotografie hero",
      type: "figure",
      group: "hero",
      description: "Fotografie editorială, de preferat verticală, calitate mare.",
    }),
    defineField({
      name: "heroVideo",
      title: "Video hero (opțional, MP4)",
      type: "file",
      group: "hero",
      options: { accept: "video/mp4" },
      description:
        "Dacă este completat, videoclipul înlocuiește fotografia. Fără sunet, fișier optimizat.",
    }),
    defineField({
      name: "heroPrimaryCta",
      title: "Buton principal",
      type: "ctaButton",
      group: "hero",
      initialValue: { label: "Programează un machiaj", href: "/programare", style: "primary" },
    }),
    defineField({
      name: "heroSecondaryCta",
      title: "Buton secundar",
      type: "ctaButton",
      group: "hero",
      initialValue: { label: "Descoperă cursurile", href: "/cursuri", style: "secondary" },
    }),

    // SECTIONS
    defineField({
      name: "introTitle",
      title: "Titlu — introducere despre Alexandra",
      type: "string",
      group: "sections",
      initialValue: "O poveste despre atenție la detalii",
    }),
    defineField({
      name: "introText",
      title: "Text — introducere despre Alexandra",
      type: "text",
      rows: 4,
      group: "sections",
    }),
    defineField({
      name: "introImage",
      title: "Fotografie — introducere",
      type: "figure",
      group: "sections",
    }),
    defineField({
      name: "servicesTitle",
      title: "Titlu — secțiunea servicii",
      type: "string",
      group: "sections",
      initialValue: "Servicii de machiaj",
    }),
    defineField({
      name: "servicesIntro",
      title: "Text scurt — secțiunea servicii",
      type: "text",
      rows: 2,
      group: "sections",
    }),
    defineField({
      name: "editorialTitle",
      title: "Titlu — experiența din studio",
      type: "string",
      group: "sections",
      initialValue: "Experiența din studio",
    }),
    defineField({
      name: "editorialText",
      title: "Text — experiența din studio",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
      group: "sections",
    }),
    defineField({
      name: "editorialImage",
      title: "Fotografie — experiența din studio",
      type: "figure",
      group: "sections",
    }),
    defineField({
      name: "coursesTitle",
      title: "Titlu — secțiunea cursuri",
      type: "string",
      group: "sections",
      initialValue: "Cursuri de make-up",
    }),
    defineField({
      name: "coursesIntro",
      title: "Text scurt — secțiunea cursuri",
      type: "text",
      rows: 2,
      group: "sections",
    }),
    defineField({
      name: "galleryTitle",
      title: "Titlu — galerie selectată",
      type: "string",
      group: "sections",
      initialValue: "Din portofoliu",
    }),
    defineField({
      name: "processTitle",
      title: "Titlu — procesul programării",
      type: "string",
      group: "sections",
      initialValue: "Cum decurge o programare",
    }),
    defineField({
      name: "processSteps",
      title: "Pași proces programare",
      type: "array",
      group: "sections",
      of: [
        defineArrayMember({
          type: "object",
          name: "step",
          fields: [
            defineField({
              name: "title",
              title: "Titlu pas",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({ name: "description", title: "Descriere pas", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        }),
      ],
    }),
    defineField({
      name: "instagramTitle",
      title: "Titlu — secțiune Instagram",
      type: "string",
      group: "sections",
      initialValue: "Urmărește-mă pe Instagram",
    }),
    defineField({
      name: "finalCtaTitle",
      title: "Titlu — CTA final",
      type: "string",
      group: "sections",
      initialValue: "Hai să pregătim machiajul perfect pentru tine.",
    }),
    defineField({
      name: "finalCtaText",
      title: "Text — CTA final",
      type: "text",
      rows: 2,
      group: "sections",
    }),

    // BEFORE/AFTER
    defineField({
      name: "beforeAfterTitle",
      title: "Titlu secțiune",
      type: "string",
      group: "beforeAfter",
      initialValue: "Înainte și după",
    }),
    defineField({
      name: "beforeAfterIntro",
      title: "Text introductiv",
      type: "text",
      rows: 2,
      group: "beforeAfter",
    }),
    defineField({
      name: "beforeAfterPairs",
      title: "Perechi de fotografii",
      type: "array",
      group: "beforeAfter",
      of: [
        defineArrayMember({
          type: "object",
          name: "pair",
          fields: [
            defineField({ name: "label", title: "Etichetă (opțional)", type: "string" }),
            defineField({
              name: "before",
              title: "Fotografie „înainte”",
              type: "figure",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "after",
              title: "Fotografie „după”",
              type: "figure",
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "label", media: "after.image" } },
        }),
      ],
    }),

    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Pagina principală" };
    },
  },
});
