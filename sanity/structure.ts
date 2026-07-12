import { icons } from "@sanity/icons";
import type { StructureResolver } from "sanity/structure";

type IconComponent = (typeof icons)[keyof typeof icons];

const singleton = (
  S: Parameters<StructureResolver>[0],
  id: string,
  title: string,
  icon?: IconComponent,
) => S.listItem().id(id).title(title).icon(icon).child(S.document().schemaType(id).documentId(id));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Alexandra Make Up — Conținut")
    .items([
      singleton(S, "homepage", "Pagina principală", icons.home),
      S.divider(),

      S.listItem()
        .id("service")
        .title("Servicii")
        .icon(icons.sparkles)
        .child(
          S.documentTypeList("service")
            .title("Servicii")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),

      S.listItem()
        .id("course")
        .title("Cursuri")
        .icon(icons.book)
        .child(
          S.documentTypeList("course")
            .title("Cursuri")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),

      S.listItem()
        .id("portfolio")
        .title("Portofoliu")
        .icon(icons.images)
        .child(
          S.list()
            .title("Portofoliu")
            .items([
              S.listItem()
                .id("portfolioItem")
                .title("Lucrări")
                .child(
                  S.documentTypeList("portfolioItem")
                    .title("Lucrări portofoliu")
                    .defaultOrdering([{ field: "order", direction: "asc" }]),
                ),
              S.listItem()
                .id("portfolioCategory")
                .title("Categorii")
                .child(S.documentTypeList("portfolioCategory").title("Categorii portofoliu")),
            ]),
        ),

      S.listItem()
        .id("testimonial")
        .title("Testimoniale")
        .icon(icons.comment)
        .child(S.documentTypeList("testimonial").title("Testimoniale")),

      singleton(S, "aboutPage", "Despre Alexandra", icons.user),

      S.listItem()
        .id("faq")
        .title("Întrebări frecvente")
        .icon(icons["help-circle"])
        .child(S.documentTypeList("faq").title("Întrebări frecvente")),

      S.listItem()
        .id("formSubmission")
        .title("Programări și formulare")
        .icon(icons.envelope)
        .child(
          S.documentTypeList("formSubmission")
            .title("Cereri primite")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }]),
        ),

      singleton(S, "contactInfo", "Date de contact", icons.pin),

      S.divider(),

      S.listItem()
        .id("settings-group")
        .title("Setări generale")
        .icon(icons.cog)
        .child(
          S.list()
            .title("Setări generale")
            .items([
              singleton(S, "siteSettings", "Setări site", icons.cog),
              singleton(S, "navigation", "Meniu de navigare", icons.menu),
              singleton(S, "footer", "Subsol (Footer)", icons.edit),
              S.listItem()
                .id("legalPage")
                .title("Pagini legale (GDPR)")
                .child(S.documentTypeList("legalPage").title("Pagini legale")),
            ]),
        ),

      singleton(S, "seoDefaults", "SEO", icons.search),
    ]);
