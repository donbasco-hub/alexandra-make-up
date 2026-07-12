/**
 * Populează un proiect Sanity real cu conținutul demonstrativ al site-ului
 * (aceleași texte și prețuri ca în lib/demo-data.ts, folosite ca fallback
 * local). Rulează o singură dată, după ce ai completat .env.local cu
 * NEXT_PUBLIC_SANITY_PROJECT_ID și SANITY_API_WRITE_TOKEN.
 *
 *   npm run seed
 *
 * Scriptul este idempotent: documentele singleton sunt create cu
 * createOrReplace, iar restul documentelor folosesc un _id fix — rulările
 * repetate suprascriu aceleași documente în loc să creeze duplicate.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "\n[seed] Lipsesc NEXT_PUBLIC_SANITY_PROJECT_ID sau SANITY_API_WRITE_TOKEN din .env.local.\n" +
      "Configurează-le înainte de a rula `npm run seed`. Vezi README.md.\n",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
});

const assetCache = new Map<string, string>();

async function uploadPlaceholder(filename: string): Promise<string> {
  if (assetCache.has(filename)) return assetCache.get(filename) as string;
  const filePath = path.join(process.cwd(), "public", "placeholders", filename);
  const buffer = readFileSync(filePath);
  const asset = await client.assets.upload("image", buffer, {
    filename,
    contentType: "image/svg+xml",
  });
  assetCache.set(filename, asset._id);
  return asset._id;
}

async function figure(filename: string, alt: string, caption?: string) {
  const assetId = await uploadPlaceholder(filename);
  return {
    _type: "figure",
    image: { _type: "image", asset: { _type: "reference", _ref: assetId } },
    alt,
    ...(caption ? { caption } : {}),
  };
}

function block(text: string) {
  return {
    _type: "block",
    style: "normal",
    children: [{ _type: "span", text }],
  };
}

async function seed() {
  console.log(`[seed] Se conectează la proiectul ${projectId} (dataset: ${dataset})...`);

  // --- Setări generale ---
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    wordmark: "Alexandra Make Up",
    tagline: "Studio de machiaj & cursuri, Râmnicu Vâlcea",
    showWhatsappButton: true,
    showCookieBanner: true,
    analyticsEnabled: true,
  });

  await client.createOrReplace({
    _id: "navigation",
    _type: "navigation",
    links: [
      { _type: "navLink", _key: "n1", label: "Servicii", href: "/servicii" },
      { _type: "navLink", _key: "n2", label: "Cursuri", href: "/cursuri" },
      { _type: "navLink", _key: "n3", label: "Portofoliu", href: "/portofoliu" },
      { _type: "navLink", _key: "n4", label: "Despre", href: "/despre" },
      { _type: "navLink", _key: "n5", label: "Contact", href: "/contact" },
    ],
    primaryCtaLabel: "Programează-te",
  });

  await client.createOrReplace({
    _id: "footer",
    _type: "footer",
    footerText:
      "Studio de machiaj profesional și cursuri de make-up în Râmnicu Vâlcea, dedicat eleganței și încrederii în sine.",
    links: [
      {
        _type: "footerLink",
        _key: "f1",
        label: "Politica de confidențialitate",
        href: "/politica-de-confidentialitate",
      },
      {
        _type: "footerLink",
        _key: "f2",
        label: "Termeni și condiții",
        href: "/termeni-si-conditii",
      },
      { _type: "footerLink", _key: "f3", label: "Politica de cookies", href: "/politica-cookies" },
    ],
    copyrightText: "© Alexandra Make Up. Toate drepturile rezervate.",
  });

  await client.createOrReplace({
    _id: "seoDefaults",
    _type: "seoDefaults",
    titleTemplate: "%s | Alexandra Make Up",
    defaultTitle: "Alexandra Make Up — Machiaj profesional și cursuri de make-up în Râmnicu Vâlcea",
    defaultDescription:
      "Studio de machiaj profesional și cursuri de make-up în Râmnicu Vâlcea. Machiaj de ocazie, machiaj de mireasă și cursuri de automachiaj și perfecționare.",
    keywords: [
      "make-up artist Râmnicu Vâlcea",
      "machiaj profesional Râmnicu Vâlcea",
      "machiaj mireasă Vâlcea",
      "curs automachiaj Râmnicu Vâlcea",
      "curs make-up Vâlcea",
      "curs perfecționare make-up",
    ],
  });

  await client.createOrReplace({
    _id: "contactInfo",
    _type: "contactInfo",
    businessName: "Alexandra Make Up Studio",
    city: "Râmnicu Vâlcea",
    phone: "+40 7XX XXX XXX",
    whatsapp: "407xxxxxxxx",
    email: "contact@alexandramakeup.ro",
    instagramHandle: "@alexandramakeup",
    instagramUrl: "https://www.instagram.com/alexandramakeup",
    address: "Râmnicu Vâlcea (adresă de completat)",
    scheduleNote: "Doar pe bază de programare",
  });

  // --- Portofoliu: categorii ---
  const categories = [
    { id: "portfolioCategory.mireasa", title: "Mireasă", slug: "mireasa", order: 1 },
    { id: "portfolioCategory.softglam", title: "Soft Glam", slug: "soft-glam", order: 2 },
    { id: "portfolioCategory.glam", title: "Glam", slug: "glam", order: 3 },
    { id: "portfolioCategory.editorial", title: "Editorial", slug: "editorial", order: 4 },
  ];
  for (const cat of categories) {
    await client.createOrReplace({
      _id: cat.id,
      _type: "portfolioCategory",
      title: cat.title,
      slug: { _type: "slug", current: cat.slug },
      order: cat.order,
    });
  }

  // --- Servicii ---
  await client.createOrReplace({
    _id: "service.machiaj-de-ocazie",
    _type: "service",
    name: "Machiaj de ocazie",
    slug: { _type: "slug", current: "machiaj-de-ocazie" },
    shortDescription:
      "Un machiaj impecabil, adaptat trăsăturilor tale și evenimentului pentru care te pregătești.",
    benefits: [
      "Adaptat fizionomiei și tenului tău",
      "Rezistență pe termen lung, potrivit pentru fotografii",
      "Produse profesionale, potrivite inclusiv tenurilor sensibile",
    ],
    included: [
      "Consultație scurtă înainte de machiaj",
      "Pregătirea tenului",
      "Machiaj complet ochi, ten și buze",
      "Retușuri finale pentru rezistență",
    ],
    recommendations: [
      "Vino cu tenul curat, fără machiaj",
      "Adu o fotografie de inspirație, dacă ai una",
      "Anunță din timp orice sensibilitate a pielii",
    ],
    price: 280,
    currency: "lei",
    duration: "60–90 minute",
    order: 1,
    featured: true,
    active: true,
    mainImage: await figure(
      "service-occasion.svg",
      "Machiaj de ocazie, ten luminos și privire definită",
    ),
  });

  await client.createOrReplace({
    _id: "service.machiaj-de-mireasa",
    _type: "service",
    name: "Machiaj de mireasă",
    slug: { _type: "slug", current: "machiaj-de-mireasa" },
    shortDescription:
      "Machiaj de mireasă rezistent și natural, gândit pentru cea mai importantă zi, cu atenție la fiecare detaliu.",
    benefits: [
      "Machiaj rezistent pe toată durata evenimentului",
      "Aspect natural, potrivit pentru fotografii și video",
      "Discuție prealabilă pentru a stabili stilul dorit",
    ],
    included: [
      "Test de machiaj recomandat înainte de nuntă",
      "Pregătirea și hidratarea tenului",
      "Machiaj complet, cu tehnici de rezistență îndelungată",
      "Kit mic de retuș pentru pe parcursul zilei",
    ],
    recommendations: [
      "Programează testul de machiaj cu câteva săptămâni înainte",
      "Vino cu tenul curat și bine hidratat",
      "Adu rochia sau o fotografie a acesteia, dacă este posibil",
    ],
    price: 350,
    currency: "lei",
    duration: "90–120 minute",
    order: 2,
    featured: true,
    active: true,
    mainImage: await figure("service-bridal.svg", "Machiaj de mireasă natural și elegant"),
  });

  // --- Testimoniale ---
  const testimonialAutomachiaj = {
    _id: "testimonial.maria",
    _type: "testimonial",
    clientName: "Testimonial exemplu — Maria",
    quote:
      "Cursul de automachiaj mi-a schimbat complet rutina de dimineață. Acum știu exact ce produse mi se potrivesc și cum să le folosesc.",
    rating: 5,
    context: "Curs de automachiaj",
    isDemoContent: true,
    order: 3,
    active: true,
  };
  await client.createOrReplace(testimonialAutomachiaj);
  await client.createOrReplace({
    _id: "testimonial.ioana",
    _type: "testimonial",
    clientName: "Testimonial exemplu — Ioana",
    quote:
      "Machiajul a rezistat perfect toată seara, iar rezultatul a fost exact ce mi-am dorit: natural și elegant. M-am simțit foarte în largul meu.",
    rating: 5,
    context: "Machiaj de ocazie",
    isDemoContent: true,
    order: 1,
    active: true,
  });
  await client.createOrReplace({
    _id: "testimonial.diana",
    _type: "testimonial",
    clientName: "Testimonial exemplu — Diana",
    quote:
      "Alexandra a înțeles imediat ce îmi doream pentru ziua nunții. Atenția la detalii a fost impresionantă, iar machiajul a rezistat de dimineață până noaptea târziu.",
    rating: 5,
    context: "Machiaj de mireasă",
    isDemoContent: true,
    order: 2,
    active: true,
  });

  // --- Cursuri ---
  await client.createOrReplace({
    _id: "course.curs-automachiaj",
    _type: "course",
    title: "Curs de automachiaj",
    slug: { _type: "slug", current: "curs-automachiaj" },
    subtitle: "Machiajul tău, pe înțelesul tău",
    shortDescription:
      "Un curs practic în care înveți să îți accentuezi trăsăturile și să obții un machiaj impecabil, zi de zi.",
    benefits: [
      "Înveți tehnici adaptate propriei fizionomii",
      "Descoperi produsele potrivite tenului tău",
      "Câștigi încredere în machiajul propriu",
    ],
    included: [
      "Suport scris cu pașii parcurși",
      "Exersare ghidată, pas cu pas",
      "Recomandări personalizate de produse",
    ],
    requirements: ["Fără experiență necesară", "Trusă proprie de bază (dacă ai una)"],
    curriculum: [
      {
        _type: "module",
        _key: "m1",
        title: "Pregătirea tenului",
        description: "Curățare, hidratare și amorsarea corectă a pielii.",
      },
      {
        _type: "module",
        _key: "m2",
        title: "Corectare și camuflaj",
        description: "Uniformizarea tenului și acoperirea imperfecțiunilor.",
      },
      {
        _type: "module",
        _key: "m3",
        title: "Machiaj ochi adaptat formei",
        description: "Tehnici simple, potrivite formei ochilor tăi.",
      },
      {
        _type: "module",
        _key: "m4",
        title: "Definirea sprâncenelor și a buzelor",
        description: "Finisaje care completează întregul look.",
      },
    ],
    price: 900,
    currency: "lei",
    duration: "6 ore",
    format: "Individual sau grup restrâns",
    level: "toate",
    status: "disponibil",
    ctaLabel: "Solicită înscrierea",
    order: 1,
    featured: true,
    active: true,
    testimonial: { _type: "reference", _ref: "testimonial.maria" },
    mainImage: await figure("course-selfmakeup.svg", "Curs de automachiaj, exercițiu practic"),
  });

  await client.createOrReplace({
    _id: "course.curs-individual-perfectionare",
    _type: "course",
    title: "Curs individual de perfecționare",
    slug: { _type: "slug", current: "curs-individual-perfectionare" },
    subtitle: "O zi de lucru 1 la 1 cu Alexandra",
    shortDescription:
      "O sesiune intensivă, personalizată, pentru a-ți perfecționa tehnica pe un machiaj ales împreună cu Alexandra.",
    benefits: [
      "Atenție completă, doar pentru tine",
      "Machiaj ales împreună, în funcție de nevoile tale",
      "Combinație echilibrată de teorie și practică",
    ],
    included: [
      "Discuție inițială pentru a stabili obiectivele",
      "Teorie aplicată direct pe machiajul ales",
      "Practică ghidată, cu observații în timp real",
    ],
    requirements: ["Recomandat cursantelor cu noțiuni de bază"],
    curriculum: [
      {
        _type: "module",
        _key: "m1",
        title: "Stabilirea obiectivelor",
        description: "Alegerea machiajului și a tehnicilor de exersat.",
      },
      {
        _type: "module",
        _key: "m2",
        title: "Teorie aplicată",
        description: "Explicații clare, direct pe exemplul ales.",
      },
      {
        _type: "module",
        _key: "m3",
        title: "Practică ghidată",
        description: "Exersare cu corectări și recomandări punctuale.",
      },
    ],
    price: 1500,
    currency: "lei",
    duration: "6 ore",
    format: "1 la 1",
    level: "intermediar",
    status: "disponibil",
    ctaLabel: "Solicită înscrierea",
    order: 2,
    featured: true,
    active: true,
    mainImage: await figure("course-refinement.svg", "Curs individual de perfecționare machiaj"),
  });

  await client.createOrReplace({
    _id: "course.curs-profesional-de-baza",
    _type: "course",
    title: "Curs profesional de bază",
    slug: { _type: "slug", current: "curs-profesional-de-baza" },
    subtitle: "Detalii în curând",
    shortDescription:
      "Un curs complet, gândit pentru cele care vor să înceapă o meserie în machiaj profesional.",
    benefits: [
      "Fundamente solide de machiaj profesional",
      "Practică susținută pe parcursul a două săptămâni",
      "Kit de pensule inclus",
    ],
    included: ["Kit de pensule profesional"],
    kitItems: ["Kit de pensule profesional"],
    price: 4000,
    currency: "lei",
    duration: "Două săptămâni, luni–vineri (orientativ)",
    format: "Grupă restrânsă",
    level: "incepator",
    status: "in_pregatire",
    ctaLabel: "Anunță-mă la lansare",
    order: 3,
    featured: false,
    active: true,
    mainImage: await figure("course-professional.svg", "Curs profesional de bază — în pregătire"),
  });

  // --- Portofoliu: lucrări ---
  const portfolioItems = [
    {
      id: "p1",
      title: "Machiaj de mireasă — lumină naturală",
      slug: "machiaj-mireasa-lumina-naturala",
      cat: "portfolioCategory.mireasa",
      makeup: "Machiaj de mireasă",
      img: "portfolio-bride-1.svg",
      featured: true,
    },
    {
      id: "p2",
      title: "Machiaj de mireasă — clasic",
      slug: "machiaj-mireasa-clasic",
      cat: "portfolioCategory.mireasa",
      makeup: "Machiaj de mireasă",
      img: "portfolio-bride-2.svg",
      featured: false,
    },
    {
      id: "p3",
      title: "Soft Glam — zi de eveniment",
      slug: "soft-glam-eveniment",
      cat: "portfolioCategory.softglam",
      makeup: "Soft Glam",
      img: "portfolio-softglam-1.svg",
      featured: true,
    },
    {
      id: "p4",
      title: "Soft Glam — ten radiant",
      slug: "soft-glam-ten-radiant",
      cat: "portfolioCategory.softglam",
      makeup: "Soft Glam",
      img: "portfolio-softglam-2.svg",
      featured: false,
    },
    {
      id: "p5",
      title: "Glam — seară elegantă",
      slug: "glam-seara-eleganta",
      cat: "portfolioCategory.glam",
      makeup: "Glam",
      img: "portfolio-glam-1.svg",
      featured: true,
    },
    {
      id: "p6",
      title: "Glam — privire intensă",
      slug: "glam-privire-intensa",
      cat: "portfolioCategory.glam",
      makeup: "Glam",
      img: "portfolio-glam-2.svg",
      featured: false,
    },
    {
      id: "p7",
      title: "Editorial — concept fashion",
      slug: "editorial-concept-fashion",
      cat: "portfolioCategory.editorial",
      makeup: "Editorial",
      img: "portfolio-editorial-1.svg",
      featured: true,
    },
    {
      id: "p8",
      title: "Editorial — texturi și culoare",
      slug: "editorial-texturi-culoare",
      cat: "portfolioCategory.editorial",
      makeup: "Editorial",
      img: "portfolio-editorial-2.svg",
      featured: false,
    },
  ];
  for (const [index, item] of portfolioItems.entries()) {
    await client.createOrReplace({
      _id: `portfolioItem.${item.id}`,
      _type: "portfolioItem",
      title: item.title,
      slug: { _type: "slug", current: item.slug },
      category: { _type: "reference", _ref: item.cat },
      makeupType: item.makeup,
      order: index,
      featured: item.featured,
      active: true,
      mainImage: await figure(item.img, item.title),
    });
  }

  // --- FAQ ---
  const faqs = [
    {
      q: "Cu cât timp înainte trebuie să mă programez?",
      a: "Recomandăm o programare cu cel puțin 1-2 săptămâni înainte pentru machiajul de ocazie și cu câteva luni înainte pentru machiajul de mireasă, mai ales în sezonul de nunți.",
      cat: "programari",
    },
    {
      q: "Machiajul rezistă pe parcursul unei zile întregi de eveniment?",
      a: "Da. Folosim tehnici și produse profesionale gândite pentru rezistență îndelungată, adaptate tipului tău de ten.",
      cat: "servicii",
    },
    {
      q: "Este nevoie de experiență pentru cursul de automachiaj?",
      a: "Nu este nevoie de nicio experiență anterioară. Cursul este structurat pas cu pas, pornind de la noțiuni de bază.",
      cat: "cursuri",
    },
    {
      q: "Pot veni cu o fotografie de inspirație la programare?",
      a: "Da, este chiar recomandat. Ne ajută să discutăm rezultatul dorit înainte de a începe machiajul.",
      cat: "general",
    },
    {
      q: "Ce se întâmplă dacă o grupă de curs este completă?",
      a: "Te poți înscrie pe lista de așteptare prin formularul de interes, iar te vom contacta imediat ce se eliberează un loc sau se deschide o grupă nouă.",
      cat: "cursuri",
    },
  ];
  for (const [index, faq] of faqs.entries()) {
    await client.createOrReplace({
      _id: `faq.${index + 1}`,
      _type: "faq",
      question: faq.q,
      answer: faq.a,
      category: faq.cat,
      order: index,
      active: true,
    });
  }

  // --- Despre Alexandra ---
  await client.createOrReplace({
    _id: "aboutPage",
    _type: "aboutPage",
    pageTitle: "Despre Alexandra",
    intro:
      "Machiajul este, pentru mine, o formă de atenție — la ten, la trăsături, la personalitate și la momentul pe care îl trăiești.",
    story: [
      block(
        "Pasiunea pentru machiaj a început ca o curiozitate pentru detalii — cum schimbă lumina o culoare, cum se adaptează o tehnică la o formă de ochi, cum influențează încrederea unui om felul în care se simte în oglindă.",
      ),
      block(
        "De-a lungul timpului, această curiozitate a devenit o meserie construită cu răbdare: exersare constantă, atenție la nevoile fiecărui client și dorința de a face fiecare machiaj să pară făcut special pentru persoana respectivă.",
      ),
    ],
    values: [
      {
        _type: "value",
        _key: "v1",
        title: "Atenție la detalii",
        description:
          "Fiecare machiaj pornește de la o analiză atentă a tenului și a trăsăturilor tale.",
      },
      {
        _type: "value",
        _key: "v2",
        title: "Adaptare, nu șabloane",
        description:
          "Nu există un singur machiaj „potrivit tuturor” — fiecare client primește o abordare personalizată.",
      },
      {
        _type: "value",
        _key: "v3",
        title: "Confort și încredere",
        description:
          "Vreau ca fiecare client să se simtă confortabil și încrezătoare, nu doar „machiată”.",
      },
    ],
    portrait: await figure("about-portrait.svg", "Portret Alexandra, fondatoarea studioului"),
  });

  // --- Homepage ---
  await client.createOrReplace({
    _id: "homepage",
    _type: "homepage",
    heroTitle: "Frumusețea ta, pusă în valoare cu precizie.",
    heroSubtitle:
      "Machiaj profesional și cursuri de make-up într-un studio dedicat eleganței, tehnicii și încrederii în sine.",
    heroImage: await figure("hero-portrait.svg", "Machiaj editorial, studio Alexandra Make Up"),
    heroPrimaryCta: {
      _type: "ctaButton",
      label: "Programează un machiaj",
      href: "/programare",
      style: "primary",
    },
    heroSecondaryCta: {
      _type: "ctaButton",
      label: "Descoperă cursurile",
      href: "/cursuri",
      style: "secondary",
    },
    introTitle: "O poveste despre atenție la detalii",
    introText:
      "Alexandra Make Up este un studio dedicat femeilor care își doresc un machiaj impecabil, adaptat propriei fizionomii — fie pentru o zi importantă, fie pentru a învăța, pas cu pas, propria rutină.",
    servicesTitle: "Servicii de machiaj",
    servicesIntro: "Machiaj profesional pentru ocaziile care contează cu adevărat.",
    editorialTitle: "Experiența din studio",
    editorialImage: await figure("editorial-story.svg", "Atmosfera din studioul Alexandra Make Up"),
    coursesTitle: "Cursuri de make-up",
    coursesIntro: "De la automachiaj, la perfecționare — grupe restrânse, atenție reală.",
    galleryTitle: "Din portofoliu",
    processTitle: "Cum decurge o programare",
    processSteps: [
      {
        _type: "step",
        _key: "s1",
        title: "Trimiți o solicitare",
        description: "Completezi formularul de programare cu detaliile evenimentului tău.",
      },
      {
        _type: "step",
        _key: "s2",
        title: "Confirmăm împreună detaliile",
        description: "Stabilim ora, serviciul și eventualele preferințe.",
      },
      {
        _type: "step",
        _key: "s3",
        title: "Te bucuri de machiajul tău",
        description: "Vii în studio și te lași pe mâini bune.",
      },
    ],
    instagramTitle: "Urmărește-mă pe Instagram",
    finalCtaTitle: "Hai să pregătim machiajul perfect pentru tine.",
    finalCtaText: "Rezervă o programare sau întreabă-ne orice, fără obligații.",
    beforeAfterTitle: "Înainte și după",
    beforeAfterIntro: "Transformări reale, gândite pentru fiecare tip de eveniment.",
    beforeAfterPairs: [
      {
        _type: "pair",
        _key: "b1",
        label: "Machiaj de ocazie",
        before: await figure("before-1.svg", "Înainte de machiaj"),
        after: await figure("after-1.svg", "După machiaj"),
      },
    ],
  });

  // --- Pagini legale (model orientativ) ---
  const legalPages = [
    {
      id: "legalPage.confidentialitate",
      title: "Politica de confidențialitate",
      slug: "politica-de-confidentialitate",
      body: [
        block("Ce date colectăm"),
        block(
          "Colectăm datele pe care ni le oferi voluntar prin formularele de programare și de înscriere la cursuri: nume, telefon, email (opțional) și detaliile solicitării tale.",
        ),
        block("Cum folosim datele"),
        block(
          "Folosim aceste date exclusiv pentru a răspunde solicitării tale de programare sau înscriere și pentru a te contacta în legătură cu aceasta.",
        ),
        block("Drepturile tale"),
        block(
          "Ai dreptul de a solicita accesul, rectificarea sau ștergerea datelor tale personale, contactându-ne la adresa de email afișată pe site.",
        ),
      ],
    },
    {
      id: "legalPage.termeni",
      title: "Termeni și condiții",
      slug: "termeni-si-conditii",
      body: [
        block("Utilizarea site-ului"),
        block(
          "Acest site are scop informativ și de programare pentru serviciile și cursurile oferite de Alexandra Make Up Studio.",
        ),
        block("Programări și anulări"),
        block(
          "Solicitările de programare transmise prin site nu constituie o confirmare fermă până la contactarea directă de către studio.",
        ),
      ],
    },
    {
      id: "legalPage.cookies",
      title: "Politica de cookies",
      slug: "politica-cookies",
      body: [
        block("Ce sunt cookie-urile"),
        block(
          "Cookie-urile sunt fișiere mici folosite pentru a îmbunătăți experiența ta pe site și pentru a înțelege modul în care este folosit site-ul.",
        ),
        block("Ce cookie-uri folosim"),
        block(
          "Folosim cookie-uri de analiză (Vercel Analytics) doar după acordul tău, exprimat prin bannerul afișat la prima vizită.",
        ),
      ],
    },
  ];
  for (const page of legalPages) {
    await client.createOrReplace({
      _id: page.id,
      _type: "legalPage",
      title: page.title,
      slug: { _type: "slug", current: page.slug },
      isModelContent: true,
      body: page.body,
    });
  }

  console.log("\n[seed] Conținutul demonstrativ a fost încărcat cu succes în Sanity.\n");
}

seed().catch((error) => {
  console.error("[seed] A apărut o eroare:", error);
  process.exit(1);
});
