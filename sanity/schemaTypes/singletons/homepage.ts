import { icons } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const homepage = defineType({
  name: "homepage",
  title: "Pagina principală",
  type: "document",
  icon: icons.home,
  groups: [
    { name: "vizibilitate", title: "Homepage Manager", default: true },
    { name: "hero-continut", title: "Hero — Conținut" },
    { name: "hero-desktop", title: "Hero — Media desktop" },
    { name: "hero-mobil", title: "Hero — Media mobil" },
    { name: "hero-aspect", title: "Hero — Aspect" },
    { name: "sections", title: "Secțiuni" },
    { name: "beforeAfter", title: "Înainte / după" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    // HOMEPAGE MANAGER — ordinea reală în care apar scenele pe site. Ordinea cinematică este
    // fixă (nu se poate reordona liber din Studio) ca să nu se poată strica firul narativ al
    // homepage-ului din greșeală — fiecare scenă poate fi doar arătată sau ascunsă.
    defineField({
      name: "homepageManagerInfo",
      title: "01 · Hero",
      type: "string",
      group: "vizibilitate",
      readOnly: true,
      description:
        "Prima scenă a site-ului — întotdeauna vizibilă (fără ea, homepage-ul ar rămâne fără început). Se editează în tab-urile „Hero — ...” de mai sus.",
      initialValue: "Hero este întotdeauna activ — nu poate fi ascuns.",
    }),
    defineField({
      name: "showManifest",
      title: "02 · Manifest",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Afirmația scurtă de brand, pe fundal închis, imediat după Hero.",
    }),
    defineField({
      name: "showFace",
      title: "03 · The Face",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Close-up full-bleed cu titlu mare suprapus — scena de impact vizual.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { editorialImage?: unknown } | undefined;
          if (value !== false && !doc?.editorialImage) {
            return "Această secțiune este activă, dar nu are fotografie (tab „Secțiuni” → „Fotografie close-up”). Adaugă o fotografie sau dezactiveaz-o.";
          }
          return true;
        }),
    }),
    defineField({
      name: "showBridal",
      title: "04 · Bridal",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description:
        "Serviciul „Machiaj de mireasă” — titlul, descrierea, prețul și fotografia vin din Servicii, nu se editează aici.",
    }),
    defineField({
      name: "showOccasion",
      title: "05 · Occasion",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description:
        "Serviciul „Machiaj de ocazie” — titlul, descrierea, prețul și fotografia vin din Servicii, nu se editează aici.",
    }),
    defineField({
      name: "showBeforeAfter",
      title: "06 · Înainte și după",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Comparatorul cu fotografii „înainte” și „după” (tab „Înainte / după”).",
    }),
    defineField({
      name: "showBeautyMotion",
      title: "07 · Beauty Motion",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Banda cu detalii (ochi, buze, pensule) din tab-ul „Secțiuni”.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { detailGallery?: unknown[] } | undefined;
          if (value !== false && !(doc?.detailGallery && doc.detailGallery.length > 0)) {
            return "Această secțiune este activă, dar galeria de detalii este goală — nu va apărea nimic pe site. Adaugă cel puțin o fotografie (tab „Secțiuni” → „Galerie detalii”) sau dezactiveaz-o.";
          }
          return true;
        }),
    }),
    defineField({
      name: "showAcademy",
      title: "08 · Academy",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Cursurile — implicit primele 3 active, sau cele alese manual mai jos.",
    }),
    defineField({
      name: "showPortfolio",
      title: "09 · Portofoliu",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description:
        "Lucrările evidențiate din Portofoliu, sau cele alese manual mai jos.",
    }),
    defineField({
      name: "showArtist",
      title: "10 · Alexandra",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Portretul și citatul Alexandrei — conținutul vine din meniul „Alexandra”.",
    }),
    defineField({
      name: "showFinalCta",
      title: "11 · Final CTA (Programare)",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Ultima scenă, cu îndemnul final la programare.",
    }),
    defineField({
      name: "showLocation",
      title: "12 · Locație",
      type: "boolean",
      group: "vizibilitate",
      initialValue: true,
      description: "Adresa, telefonul și harta se editează din „Studio și locație”.",
    }),

    // HERO — CONȚINUT
    defineField({
      name: "heroTitle",
      title: "Titlu principal (hero)",
      type: "string",
      group: "hero-continut",
      initialValue: "Frumusețea ta, pusă în valoare cu precizie.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroSubtitle",
      title: "Subtitlu (hero)",
      type: "text",
      rows: 2,
      group: "hero-continut",
      initialValue:
        "Machiaj profesional și cursuri de make-up într-un studio dedicat eleganței, tehnicii și încrederii în sine.",
    }),
    defineField({
      name: "heroMicrotext",
      title: "Microtext hero",
      type: "string",
      group: "hero-continut",
      description: "Text mic, discret, sub butoane — ex: „Beauty, technique, presence.”",
      initialValue: "Beauty, technique, presence.",
    }),
    defineField({
      name: "heroEditionCode",
      title: "Cod de ediție / campanie",
      type: "string",
      group: "hero-continut",
      description: "Detaliu editorial mic, ex: „AM / 01”.",
      initialValue: "AM / 01",
    }),
    defineField({
      name: "heroPrimaryCta",
      title: "Buton principal (text + link)",
      type: "ctaButton",
      group: "hero-continut",
      initialValue: { label: "Rezervă experiența", href: "/programare", style: "primary" },
    }),
    defineField({
      name: "heroSecondaryCta",
      title: "Buton secundar (text + link)",
      type: "ctaButton",
      group: "hero-continut",
      initialValue: { label: "Descoperă Academy", href: "/cursuri", style: "secondary" },
    }),

    // HERO — MEDIA DESKTOP
    defineField({
      name: "heroImage",
      title: "Imagine fallback desktop",
      type: "figure",
      group: "hero-desktop",
      description:
        "Fotografie editorială orizontală sau verticală, calitate mare (minimum 1920×1080 px). Apare dacă nu există video, și este folosită automat ca poster cât timp videoclipul se încarcă. Include text alternativ și poți alege focal point-ul (hotspot) direct pe fotografie.",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { heroVideo?: unknown } | undefined;
          if (!value && !doc?.heroVideo) {
            return "Hero este întotdeauna vizibil pe site — adaugă cel puțin o fotografie sau un video, altfel prima scenă rămâne goală.";
          }
          return true;
        }),
    }),
    defineField({
      name: "heroVideo",
      title: "Video desktop (opțional)",
      type: "file",
      group: "hero-desktop",
      options: { accept: "video/mp4" },
      description:
        "Video recomandat: MP4 H.264, 8–15 secunde, fără sunet, maximum recomandat 15 MB. Dacă este completat, înlocuiește fotografia pe ecrane mari (poate fi dezactivat temporar din tab-ul „Aspect”, fără să ștergi fișierul).",
    }),

    // HERO — MEDIA MOBIL
    defineField({
      name: "heroImageMobile",
      title: "Imagine fallback mobil (opțional)",
      type: "figure",
      group: "hero-mobil",
      description:
        "Imagine recomandată pentru telefon: verticală, minimum 1080×1600 px. Dacă lipsește, se folosește automat imaginea de desktop.",
    }),
    defineField({
      name: "heroVideoMobile",
      title: "Video mobil (opțional)",
      type: "file",
      group: "hero-mobil",
      options: { accept: "video/mp4" },
      description:
        "Opțional — un fișier mai mic, potrivit pentru date mobile. Dacă lipsește, pe telefon se folosește tot videoclipul de desktop (sau fotografia, dacă niciun video nu este încărcat).",
    }),

    // HERO — ASPECT
    defineField({
      name: "heroVideoEnabled",
      title: "Redă videoclipul (dacă există)",
      type: "boolean",
      group: "hero-aspect",
      initialValue: true,
      description:
        "Comutator de siguranță: dezactivează temporar redarea video (site-ul arată automat fotografia) fără să ștergi fișierul video încărcat.",
    }),
    defineField({
      name: "heroTextPosition",
      title: "Poziția textului",
      type: "string",
      group: "hero-aspect",
      options: {
        list: [
          { title: "Jos (recomandat)", value: "bottom" },
          { title: "Centru", value: "center" },
        ],
        layout: "radio",
      },
      initialValue: "bottom",
      description: "Doar variante testate vizual — nu poate fi poziționat liber, ca să nu se suprapună peste imagine.",
    }),
    defineField({
      name: "heroOverlay",
      title: "Intensitate umbrire peste imagine/video",
      type: "string",
      group: "hero-aspect",
      options: {
        list: [
          { title: "Discretă", value: "light" },
          { title: "Medie (recomandat)", value: "medium" },
          { title: "Puternică", value: "dark" },
        ],
        layout: "radio",
      },
      initialValue: "medium",
      description: "Controlează cât de lizibil este textul peste fotografie/video.",
    }),

    // SECTIONS
    defineField({
      name: "introTitle",
      title: "Titlu — Manifest (scena 2)",
      type: "string",
      group: "sections",
      description: "Afirmație scurtă, pe mai multe linii (folosește Enter pentru linii noi).",
      initialValue: "Nu acoperim.\nNu schimbăm.\nDefinim.",
    }),
    defineField({
      name: "introText",
      title: "Text — Manifest",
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
      title: "Titlu — scena „The Face” (close-up)",
      type: "string",
      group: "sections",
      description: "Titlu mare, suprapus peste fotografia close-up din scena 2 a homepage-ului.",
      initialValue: "NOT A MASK.\nA SIGNATURE.",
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
      title: "Fotografie close-up — scena „The Face”",
      type: "figure",
      group: "sections",
      description: "Fotografie full-bleed foarte puternică, de preferat close-up pe machiaj/ten.",
    }),
    defineField({
      name: "bridalSceneTitle",
      title: "Titlu campanie — Bridal",
      type: "string",
      group: "sections",
      initialValue: "BRIDAL, REIMAGINED",
    }),
    defineField({
      name: "bridalSceneTagline",
      title: "Tagline — Bridal",
      type: "string",
      group: "sections",
      initialValue: "Soft in daylight. Unforgettable after dark.",
    }),
    defineField({
      name: "occasionSceneTitle",
      title: "Titlu campanie — Occasion",
      type: "string",
      group: "sections",
      initialValue: "YOUR MOMENT. AMPLIFIED.",
    }),
    defineField({
      name: "occasionSceneTagline",
      title: "Tagline — Occasion",
      type: "string",
      group: "sections",
      initialValue: "Your face. Your moment. Turned all the way up.",
    }),
    defineField({
      name: "detailGallery",
      title: "Galerie detalii — scena „Beauty Motion”",
      type: "array",
      group: "sections",
      description: "Fotografii de detaliu (ochi, buze, pensule) pentru banda editorială Beauty Motion.",
      of: [defineArrayMember({ type: "figure" })],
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
      title: "Tagline — Academy",
      type: "text",
      rows: 2,
      group: "sections",
      initialValue: "Learn the technique. Develop the eye. Build your signature.",
    }),
    defineField({
      name: "academyVideo",
      title: "Video Academy (opțional, MP4)",
      type: "file",
      group: "sections",
      options: { accept: "video/mp4" },
      description: "Video scurt cu Alexandra la lucru cu o cursantă. Opțional.",
    }),
    defineField({
      name: "academyImage",
      title: "Fotografie Academy (rezervă dacă nu există video)",
      type: "figure",
      group: "sections",
      description: "Dacă lipsește, se folosește automat fotografia primului curs selectat.",
    }),
    defineField({
      name: "academySelectedCourses",
      title: "Cursuri afișate pe homepage",
      type: "array",
      group: "sections",
      of: [defineArrayMember({ type: "reference", to: [{ type: "course" }] })],
      description:
        "Alege manual ce cursuri apar în secțiunea Academy și în ce ordine. Dacă lași gol, se afișează automat primele 3 cursuri active, în ordinea lor.",
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "galleryTitle",
      title: "Titlu — galerie selectată (Portofoliu)",
      type: "string",
      group: "sections",
      initialValue: "Din portofoliu",
    }),
    defineField({
      name: "gallerySubtitle",
      title: "Subtitlu — galerie selectată",
      type: "string",
      group: "sections",
    }),
    defineField({
      name: "portfolioSelectedItems",
      title: "Lucrări afișate pe homepage",
      type: "array",
      group: "sections",
      of: [defineArrayMember({ type: "reference", to: [{ type: "portfolioItem" }] })],
      description:
        "Alege manual ce lucrări apar în banda de portofoliu de pe homepage și în ce ordine. Dacă lași gol, se afișează automat lucrările evidențiate.",
      validation: (rule) => rule.max(8),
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
      description: "Folosește Enter pentru linii noi.",
      initialValue: "READY TO BE\nUNFORGETTABLE?",
    }),
    defineField({
      name: "finalCtaText",
      title: "Text — CTA final",
      type: "text",
      rows: 2,
      group: "sections",
      initialValue: "Alexandra Make Up · Regina Maria nr. 7 · Râmnicu Vâlcea",
    }),
    defineField({
      name: "finalCtaImage",
      title: "Fotografie fundal — CTA final (opțional)",
      type: "figure",
      group: "sections",
    }),
    defineField({
      name: "finalCtaVideo",
      title: "Video fundal — CTA final (opțional, MP4)",
      type: "file",
      group: "sections",
      options: { accept: "video/mp4" },
      description: "Dacă este completat, înlocuiește fotografia de fundal.",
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
      description:
        "Pentru cel mai bun rezultat, folosește două fotografii cu aceeași poziție, lumină și încadrare — doar machiajul diferă.",
      of: [
        defineArrayMember({
          type: "object",
          name: "pair",
          fields: [
            defineField({ name: "label", title: "Titlu (opțional)", type: "string" }),
            defineField({
              name: "description",
              title: "Descriere scurtă (opțional)",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "before",
              title: "Fotografie „înainte”",
              type: "figure",
              description: "Obligatorie dacă adaugi această pereche — fără ea, perechea nu poate fi publicată.",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "after",
              title: "Fotografie „după”",
              type: "figure",
              description: "Obligatorie dacă adaugi această pereche — fără ea, perechea nu poate fi publicată.",
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "description", media: "after.image" } },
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
