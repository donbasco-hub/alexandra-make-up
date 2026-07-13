import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const contactInfo = defineType({
  name: "contactInfo",
  title: "Date de contact",
  type: "document",
  icon: icons.pin,
  description:
    "Telefonul și adresa au valorile reale ale studioului ca implicite. Emailul și Instagram-ul nu au fost inventate — completează-le cu datele reale înainte de lansare.",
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
      description: "Format local, ex: 0771 673 761. Este convertit automat la formatul +40 pentru linkurile de tel: și WhatsApp.",
      initialValue: "0771 673 761",
    }),
    defineField({
      name: "whatsapp",
      title: "Număr WhatsApp",
      type: "string",
      group: "general",
      description:
        "Poate fi identic cu telefonul. Format local sau internațional — este normalizat automat.",
      initialValue: "0771 673 761",
    }),
    defineField({
      name: "whatsappMessage",
      title: "Mesaj predefinit WhatsApp",
      type: "text",
      rows: 2,
      group: "general",
      description:
        "Textul care apare automat, precompletat, în conversația de WhatsApp când cineva apasă butonul de pe site.",
      initialValue: "Bună, Alexandra! Am văzut site-ul și doresc informații despre o programare.",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "general",
      description:
        "Necompletat implicit — nu inventăm o adresă de email. Adaugă adresa reală când este disponibilă; până atunci nu va apărea pe site.",
    }),
    defineField({
      name: "instagramHandle",
      title: "Nume utilizator Instagram",
      type: "string",
      group: "general",
      description: "Necompletat implicit — nu inventăm un cont Instagram. Adaugă-l când este disponibil.",
    }),
    defineField({
      name: "instagramUrl",
      title: "Link Instagram",
      type: "url",
      group: "general",
      description: "Necompletat implicit — linkul Instagram nu va apărea pe site până nu este introdus aici.",
    }),
    defineField({
      name: "facebookUrl",
      title: "Link Facebook",
      type: "url",
      group: "general",
      description: "Necompletat implicit — nu inventăm un cont Facebook. Adaugă-l când este disponibil.",
    }),
    defineField({
      name: "tiktokUrl",
      title: "Link TikTok",
      type: "url",
      group: "general",
      description: "Necompletat implicit — nu inventăm un cont TikTok. Adaugă-l când este disponibil.",
    }),
    defineField({
      name: "address",
      title: "Adresă completă",
      type: "string",
      group: "location",
      description: "Adresa reală a studioului.",
      initialValue: "Regina Maria nr. 7, Spațiu Comercial, Râmnicu Vâlcea, Vâlcea",
    }),
    defineField({
      name: "county",
      title: "Județ",
      type: "string",
      group: "location",
      description: "Județul studioului — folosit în datele structurate (JSON-LD) și în footer.",
      initialValue: "Vâlcea",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Link Google Maps",
      type: "url",
      group: "location",
      description:
        "Link către locația studioului pe Google Maps. Dacă este gol, se generează automat un link de căutare pornind de la adresă.",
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
      name: "locationImage",
      title: "Fotografie locație / studio",
      type: "figure",
      group: "location",
      description: "Folosită ca fundal în secțiunea de locație de pe homepage și ca imagine de rezervă dacă harta nu se poate încărca.",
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
