import { icons } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const formSubmission = defineType({
  name: "formSubmission",
  title: "Cerere primită",
  type: "document",
  icon: icons.envelope,
  description:
    "Cereri trimise automat de pe site (programări și interes pentru cursuri). Sunt doar pentru evidență — nu le edita.",
  fields: [
    defineField({
      name: "type",
      title: "Tip cerere",
      type: "string",
      readOnly: true,
      options: {
        list: [
          { title: "Solicitare programare", value: "programare" },
          { title: "Interes curs", value: "interes_curs" },
        ],
      },
    }),
    defineField({ name: "name", title: "Nume", type: "string", readOnly: true }),
    defineField({ name: "phone", title: "Telefon", type: "string", readOnly: true }),
    defineField({ name: "email", title: "Email", type: "string", readOnly: true }),
    defineField({
      name: "serviceOrCourse",
      title: "Serviciu / Curs",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "preferredDate",
      title: "Dată / perioadă dorită",
      type: "string",
      readOnly: true,
    }),
    defineField({ name: "message", title: "Mesaj", type: "text", readOnly: true }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Nou", value: "nou" },
          { title: "Contactat", value: "contactat" },
          { title: "Rezolvat", value: "rezolvat" },
        ],
      },
      initialValue: "nou",
      description: "Acesta este singurul câmp pe care îl poți schimba, pentru a urmări cererile.",
    }),
    defineField({
      name: "submittedAt",
      title: "Data trimiterii",
      type: "datetime",
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: "Cele mai recente",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "serviceOrCourse", type: "type", status: "status" },
    prepare({ title, subtitle, type, status }) {
      const typeLabel = type === "programare" ? "Programare" : "Curs";
      return {
        title: `${title} — ${typeLabel}`,
        subtitle: `${subtitle ?? ""} · ${status}`,
      };
    },
  },
});
