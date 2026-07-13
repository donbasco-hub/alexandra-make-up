import { icons } from "@sanity/icons";
import type { StructureResolver } from "sanity/structure";

import { StartPane } from "./components/StartPane";

const RECENT_TYPES = [
  "homepage",
  "service",
  "course",
  "portfolioItem",
  "aboutPage",
  "contactInfo",
  "testimonial",
  "faq",
];

type IconComponent = (typeof icons)[keyof typeof icons];

const singleton = (
  S: Parameters<StructureResolver>[0],
  id: string,
  title: string,
  icon?: IconComponent,
) => S.listItem().id(id).title(title).icon(icon).child(S.document().schemaType(id).documentId(id));

/**
 * Meniul Studio este organizat pe secțiuni de business, în limba română, ca
 * un panou de administrare pentru o singură persoană fără experiență
 * tehnică — nu pe denumiri tehnice de schemă. Ordinea urmează structura
 * convenită: Pagina principală, Servicii, Cursuri, Portofoliu, Alexandra,
 * Studio și locație, Testimoniale, Întrebări frecvente, Contact și
 * WhatsApp, Meniu și footer, SEO, Setări generale.
 *
 * „Studio și locație” și „Contact și WhatsApp” deschid amândouă același
 * document („contactInfo”) — este intenționat un singur formular, cu
 * grupuri de câmpuri distincte (Locație / General / Program), nu două
 * documente separate. Așa nu pot exista niciodată două locuri diferite
 * unde se editează același număr de telefon sau aceeași adresă.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Alexandra Make Up — Panou de administrare")
    .items([
      S.listItem()
        .id("start")
        .title("Start aici")
        .icon(icons.dashboard)
        .child(S.component(StartPane).id("start-pane").title("Start aici")),

      S.listItem()
        .id("recent")
        .title("Modificări recente")
        .icon(icons.refresh)
        .child(
          S.documentList()
            .id("recent-docs")
            .title("Modificări recente")
            .filter("_type in $types")
            .params({ types: RECENT_TYPES })
            .defaultOrdering([{ field: "_updatedAt", direction: "desc" }]),
        ),

      S.divider(),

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

      singleton(S, "aboutPage", "Alexandra", icons.user),

      S.listItem()
        .id("studio-locatie")
        .title("Studio și locație")
        .icon(icons.pin)
        .child(
          S.document().schemaType("contactInfo").documentId("contactInfo").title("Studio și locație"),
        ),

      S.listItem()
        .id("testimonial")
        .title("Testimoniale")
        .icon(icons.comment)
        .child(S.documentTypeList("testimonial").title("Testimoniale")),

      S.listItem()
        .id("faq")
        .title("Întrebări frecvente")
        .icon(icons["help-circle"])
        .child(S.documentTypeList("faq").title("Întrebări frecvente")),

      S.listItem()
        .id("contact-whatsapp")
        .title("Contact și WhatsApp")
        .icon(icons.comment)
        .child(
          S.document()
            .schemaType("contactInfo")
            .documentId("contactInfo")
            .title("Contact și WhatsApp"),
        ),

      S.listItem()
        .id("formSubmission")
        .title("Cereri primite (programări și cursuri)")
        .icon(icons.envelope)
        .child(
          S.documentTypeList("formSubmission")
            .title("Cereri primite")
            .defaultOrdering([{ field: "submittedAt", direction: "desc" }]),
        ),

      S.divider(),

      S.listItem()
        .id("meniu-footer")
        .title("Meniu și footer")
        .icon(icons.menu)
        .child(
          S.list()
            .title("Meniu și footer")
            .items([
              singleton(S, "navigation", "Meniu de navigare", icons.menu),
              singleton(S, "footer", "Subsol (Footer)", icons.edit),
            ]),
        ),

      singleton(S, "seoDefaults", "SEO", icons.search),

      S.listItem()
        .id("settings-group")
        .title("Setări generale")
        .icon(icons.cog)
        .child(
          S.list()
            .title("Setări generale")
            .items([
              singleton(S, "siteSettings", "Setări site", icons.cog),
              S.listItem()
                .id("legalPage")
                .title("Pagini legale (GDPR)")
                .child(S.documentTypeList("legalPage").title("Pagini legale")),
            ]),
        ),
    ]);
