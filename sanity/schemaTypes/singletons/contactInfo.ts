import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const contactInfo = defineType({
  name: "contactInfo",
  title: "Date de contact",
  type: "document",
  icon: icons.pin,
  description:
    "ATENȚIE: adresa, telefonul și emailul de mai jos sunt valori demonstrative (placeholder). Înlocuiește-le cu datele reale ale studioului înainte de lansare.",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "location", title: "Locație" },
    { name: "hours", title: "Program" },
  ],
  fields: [
    defineField({
      name: "businessName",
      title: "Denumire",
      type: "string",
      group: "general",
      initialValue: "Alexandra Make Up Studio",
    }),
    defineField({
      name: "city",
      title: "Oraș",
      type: "string",
      group: "general",
      initialValue: "Râmnicu Vâlcea",
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      type: "string",
      group: "general",
      description: "PLACEHOLDER — înlocuiește cu numărul real.",
      initialValue: "+40 7XX XXX XXX",
    }),
    defineField({
      name: "whatsapp",
      title: "Număr WhatsApp",
      type: "string",
      group: "general",
      description:
        "Format internațional, fără spații, ex: 407xxxxxxxx. PLACEHOLDER — înlocuiește cu numărul real.",
      initialValue: "407xxxxxxxx",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "general",
      description: "PLACEHOLDER — înlocuiește cu adresa reală.",
      initialValue: "contact@alexandramakeup.ro",
    }),
    defineField({
      name: "instagramHandle",
      title: "Nume utilizator Instagram",
      type: "string",
      group: "general",
      initialValue: "@alexandramakeup",
    }),
    defineField({
      name: "instagramUrl",
      title: "Link Instagram",
      type: "url",
      group: "general",
      initialValue: "https://www.instagram.com/alexandramakeup",
    }),
    defineField({
      name: "address",
      title: "Adresă completă",
      type: "string",
      group: "location",
      description: "PLACEHOLDER — de completat cu adresa exactă a studioului.",
      initialValue: "Râmnicu Vâlcea (adresă de completat)",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Link Google Maps",
      type: "url",
      group: "location",
      description: "Link către locația studioului pe Google Maps.",
    }),
    defineField({
      name: "mapLatitude",
      title: "Latitudine",
      type: "number",
      group: "location",
    }),
    defineField({
      name: "mapLongitude",
      title: "Longitudine",
      type: "number",
      group: "location",
    }),
    defineField({
      name: "scheduleNote",
      title: "Program",
      type: "string",
      group: "hours",
      initialValue: "Doar pe bază de programare",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Date de contact" };
    },
  },
});
