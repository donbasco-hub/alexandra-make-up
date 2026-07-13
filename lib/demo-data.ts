/**
 * Conținut demonstrativ, folosit ca fallback atunci când Sanity nu este
 * configurat (sau documentul cerut nu există încă în dataset). Aceleași
 * date sunt încărcate într-un proiect Sanity real de scripts/seed.ts.
 */
import type {
  AboutPageView,
  ContactInfoView,
  CourseView,
  FaqView,
  FooterView,
  HomepageView,
  LegalPageView,
  NavigationView,
  PortfolioCategoryView,
  PortfolioItemView,
  SeoDefaultsView,
  ServiceView,
  SiteSettingsView,
  TestimonialView,
} from "@/types/content";
import { headingWithParagraphs, paragraphsToBlocks } from "@/lib/portable-text";

const img = (src: string, alt: string): { src: string; alt: string } => ({
  src: `/placeholders/${src}`,
  alt,
});

export const demoSiteSettings: SiteSettingsView = {
  wordmark: "Alexandra Make Up",
  tagline: "Studio de machiaj & cursuri, Râmnicu Vâlcea",
  showWhatsappButton: true,
  showCookieBanner: true,
  analyticsEnabled: true,
};

export const demoNavigation: NavigationView = {
  links: [
    { label: "Servicii", href: "/servicii" },
    { label: "Cursuri", href: "/cursuri" },
    { label: "Portofoliu", href: "/portofoliu" },
    { label: "Despre", href: "/despre" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCtaLabel: "Programează-te",
};

export const demoFooter: FooterView = {
  footerText:
    "Studio de machiaj profesional și cursuri de make-up în Râmnicu Vâlcea, dedicat eleganței și încrederii în sine.",
  links: [
    { label: "Politica de confidențialitate", href: "/politica-de-confidentialitate" },
    { label: "Termeni și condiții", href: "/termeni-si-conditii" },
    { label: "Politica de cookies", href: "/politica-cookies" },
  ],
  copyrightText: "© Alexandra Make Up. Toate drepturile rezervate.",
};

const STUDIO_ADDRESS = "Regina Maria nr. 7, Spațiu Comercial, Râmnicu Vâlcea, Vâlcea";

export const demoContactInfo: ContactInfoView = {
  businessName: "Alexandra Make Up Studio",
  city: "Râmnicu Vâlcea",
  phone: "0771 673 761",
  whatsapp: "0771 673 761",
  whatsappMessage: "Bună, Alexandra! Am văzut site-ul și doresc informații despre o programare.",
  // Email, Instagram, Facebook și TikTok nu sunt inventate — rămân necompletate până la introducerea datelor reale în Sanity.
  email: undefined,
  instagramHandle: undefined,
  instagramUrl: undefined,
  facebookUrl: undefined,
  tiktokUrl: undefined,
  address: STUDIO_ADDRESS,
  county: "Vâlcea",
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STUDIO_ADDRESS)}`,
  locationImage: img("studio-1.svg", "Interior studio Alexandra Make Up"),
  scheduleNote: "Doar pe bază de programare",
  isPlaceholder: false,
};

export const demoSeoDefaults: SeoDefaultsView = {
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
};

export const demoServices: ServiceView[] = [
  {
    id: "service-ocazie",
    name: "Machiaj de ocazie",
    slug: "machiaj-de-ocazie",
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
    featured: true,
    mainImage: img("service-occasion.svg", "Machiaj de ocazie, ten luminos și privire definită"),
    gallery: [],
  },
  {
    id: "service-mireasa",
    name: "Machiaj de mireasă",
    slug: "machiaj-de-mireasa",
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
    featured: true,
    mainImage: img("service-bridal.svg", "Machiaj de mireasă natural și elegant"),
    gallery: [],
  },
];

export const demoCourses: CourseView[] = [
  {
    id: "course-automachiaj",
    title: "Curs de automachiaj",
    slug: "curs-automachiaj",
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
    kitItems: [],
    requirements: ["Fără experiență necesară", "Trusă proprie de bază (dacă ai una)"],
    curriculum: [
      {
        title: "Pregătirea tenului",
        description: "Curățare, hidratare și amorsarea corectă a pielii.",
      },
      {
        title: "Corectare și camuflaj",
        description: "Uniformizarea tenului și acoperirea imperfecțiunilor.",
      },
      {
        title: "Machiaj ochi adaptat formei",
        description: "Tehnici simple, potrivite formei ochilor tăi.",
      },
      {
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
    featured: true,
    mainImage: img("course-selfmakeup.svg", "Curs de automachiaj, exercițiu practic"),
    gallery: [],
  },
  {
    id: "course-perfectionare",
    title: "Curs individual de perfecționare",
    slug: "curs-individual-perfectionare",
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
    kitItems: [],
    requirements: ["Recomandat cursantelor cu noțiuni de bază"],
    curriculum: [
      {
        title: "Stabilirea obiectivelor",
        description: "Alegerea machiajului și a tehnicilor de exersat.",
      },
      { title: "Teorie aplicată", description: "Explicații clare, direct pe exemplul ales." },
      { title: "Practică ghidată", description: "Exersare cu corectări și recomandări punctuale." },
    ],
    price: 1500,
    currency: "lei",
    duration: "6 ore",
    format: "1 la 1",
    level: "intermediar",
    status: "disponibil",
    ctaLabel: "Solicită înscrierea",
    featured: true,
    mainImage: img("course-refinement.svg", "Curs individual de perfecționare machiaj"),
    gallery: [],
  },
  {
    id: "course-profesional",
    title: "Curs profesional de bază",
    slug: "curs-profesional-de-baza",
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
    requirements: [],
    curriculum: [],
    price: 4000,
    currency: "lei",
    duration: "Două săptămâni, luni–vineri (orientativ)",
    format: "Grupă restrânsă",
    level: "incepator",
    status: "in_pregatire",
    ctaLabel: "Anunță-mă la lansare",
    featured: false,
    mainImage: img("course-professional.svg", "Curs profesional de bază — în pregătire"),
    gallery: [],
  },
];

export const demoPortfolioCategories: PortfolioCategoryView[] = [
  { id: "cat-mireasa", title: "Mireasă", slug: "mireasa" },
  { id: "cat-softglam", title: "Soft Glam", slug: "soft-glam" },
  { id: "cat-glam", title: "Glam", slug: "glam" },
  { id: "cat-editorial", title: "Editorial", slug: "editorial" },
];

export const demoPortfolioItems: PortfolioItemView[] = [
  {
    id: "p1",
    title: "Machiaj de mireasă — lumină naturală",
    slug: "machiaj-mireasa-lumina-naturala",
    category: "Mireasă",
    categorySlug: "mireasa",
    makeupType: "Machiaj de mireasă",
    featured: true,
    mainImage: img("portfolio-bride-1.svg", "Machiaj de mireasă, lumină naturală"),
    additionalImages: [],
  },
  {
    id: "p2",
    title: "Machiaj de mireasă — clasic",
    slug: "machiaj-mireasa-clasic",
    category: "Mireasă",
    categorySlug: "mireasa",
    makeupType: "Machiaj de mireasă",
    featured: false,
    mainImage: img("portfolio-bride-2.svg", "Machiaj de mireasă, stil clasic"),
    additionalImages: [],
  },
  {
    id: "p3",
    title: "Soft Glam — zi de eveniment",
    slug: "soft-glam-eveniment",
    category: "Soft Glam",
    categorySlug: "soft-glam",
    makeupType: "Soft Glam",
    featured: true,
    mainImage: img("portfolio-softglam-1.svg", "Machiaj soft glam pentru eveniment"),
    additionalImages: [],
  },
  {
    id: "p4",
    title: "Soft Glam — ten radiant",
    slug: "soft-glam-ten-radiant",
    category: "Soft Glam",
    categorySlug: "soft-glam",
    makeupType: "Soft Glam",
    featured: false,
    mainImage: img("portfolio-softglam-2.svg", "Machiaj soft glam, ten radiant"),
    additionalImages: [],
  },
  {
    id: "p5",
    title: "Glam — seară elegantă",
    slug: "glam-seara-eleganta",
    category: "Glam",
    categorySlug: "glam",
    makeupType: "Glam",
    featured: true,
    mainImage: img("portfolio-glam-1.svg", "Machiaj glam pentru seară"),
    additionalImages: [],
  },
  {
    id: "p6",
    title: "Glam — privire intensă",
    slug: "glam-privire-intensa",
    category: "Glam",
    categorySlug: "glam",
    makeupType: "Glam",
    featured: false,
    mainImage: img("portfolio-glam-2.svg", "Machiaj glam, privire intensă"),
    additionalImages: [],
  },
  {
    id: "p7",
    title: "Editorial — concept fashion",
    slug: "editorial-concept-fashion",
    category: "Editorial",
    categorySlug: "editorial",
    makeupType: "Editorial",
    featured: true,
    mainImage: img("portfolio-editorial-1.svg", "Machiaj editorial, concept fashion"),
    additionalImages: [],
  },
  {
    id: "p8",
    title: "Editorial — texturi și culoare",
    slug: "editorial-texturi-culoare",
    category: "Editorial",
    categorySlug: "editorial",
    makeupType: "Editorial",
    featured: false,
    mainImage: img("portfolio-editorial-2.svg", "Machiaj editorial, texturi și culoare"),
    additionalImages: [],
  },
];

export const demoTestimonials: TestimonialView[] = [
  {
    id: "t1",
    clientName: "Testimonial exemplu — Ioana",
    quote:
      "Machiajul a rezistat perfect toată seara, iar rezultatul a fost exact ce mi-am dorit: natural și elegant. M-am simțit foarte în largul meu.",
    rating: 5,
    context: "Machiaj de ocazie",
    isDemoContent: true,
  },
  {
    id: "t2",
    clientName: "Testimonial exemplu — Diana",
    quote:
      "Alexandra a înțeles imediat ce îmi doream pentru ziua nunții. Atenția la detalii a fost impresionantă, iar machiajul a rezistat de dimineață până noaptea târziu.",
    rating: 5,
    context: "Machiaj de mireasă",
    isDemoContent: true,
  },
  {
    id: "t3",
    clientName: "Testimonial exemplu — Maria",
    quote:
      "Cursul de automachiaj mi-a schimbat complet rutina de dimineață. Acum știu exact ce produse mi se potrivesc și cum să le folosesc.",
    rating: 5,
    context: "Curs de automachiaj",
    isDemoContent: true,
  },
];

export const demoFaqs: FaqView[] = [
  {
    id: "faq1",
    question: "Cu cât timp înainte trebuie să mă programez?",
    answer:
      "Recomandăm o programare cu cel puțin 1-2 săptămâni înainte pentru machiajul de ocazie și cu câteva luni înainte pentru machiajul de mireasă, mai ales în sezonul de nunți.",
    category: "programari",
  },
  {
    id: "faq2",
    question: "Machiajul rezistă pe parcursul unei zile întregi de eveniment?",
    answer:
      "Da. Folosim tehnici și produse profesionale gândite pentru rezistență îndelungată, adaptate tipului tău de ten.",
    category: "servicii",
  },
  {
    id: "faq3",
    question: "Este nevoie de experiență pentru cursul de automachiaj?",
    answer:
      "Nu este nevoie de nicio experiență anterioară. Cursul este structurat pas cu pas, pornind de la noțiuni de bază.",
    category: "cursuri",
  },
  {
    id: "faq4",
    question: "Pot veni cu o fotografie de inspirație la programare?",
    answer:
      "Da, este chiar recomandat. Ne ajută să discutăm rezultatul dorit înainte de a începe machiajul.",
    category: "general",
  },
  {
    id: "faq5",
    question: "Ce se întâmplă dacă o grupă de curs este completă?",
    answer:
      "Te poți înscrie pe lista de așteptare prin formularul de interes, iar te vom contacta imediat ce se eliberează un loc sau se deschide o grupă nouă.",
    category: "cursuri",
  },
];

export const demoAboutPage: AboutPageView = {
  pageTitle: "Despre Alexandra",
  intro: "Nu transform chipuri.\nPun în lumină ceea ce există deja.",
  values: [
    {
      title: "Atenție la detalii",
      description:
        "Fiecare machiaj pornește de la o analiză atentă a tenului și a trăsăturilor tale.",
    },
    {
      title: "Adaptare, nu șabloane",
      description:
        "Nu există un singur machiaj „potrivit tuturor” — fiecare client primește o abordare personalizată.",
    },
    {
      title: "Confort și încredere",
      description:
        "Vreau ca fiecare client să se simtă confortabil și încrezătoare, nu doar „machiată”.",
    },
  ],
  story: paragraphsToBlocks([
    "Pasiunea pentru machiaj a început ca o curiozitate pentru detalii — cum schimbă lumina o culoare, cum se adaptează o tehnică la o formă de ochi, cum influențează încrederea unui om felul în care se simte în oglindă.",
    "De-a lungul timpului, această curiozitate a devenit o meserie construită cu răbdare: exersare constantă, atenție la nevoile fiecărui client și dorința de a face fiecare machiaj să pară făcut special pentru persoana respectivă.",
    "Astăzi, studioul Alexandra Make Up reunește această experiență într-un spațiu dedicat atât clientelor care își doresc un machiaj impecabil, cât și cursantelor care vor să învețe, pas cu pas, propriile tehnici.",
  ]),
  studioDescription: paragraphsToBlocks([
    "Studioul este amenajat pentru confort și lumină naturală, cu un spațiu dedicat exclusiv programărilor — fără grabă, fără zgomot, doar atenția de care ai nevoie.",
  ]),
  portrait: img("about-portrait.svg", "Portret Alexandra, fondatoarea studioului"),
  studioGallery: [
    img("studio-1.svg", "Interior studio Alexandra Make Up"),
    img("studio-2.svg", "Zonă de lucru în studio"),
  ],
};

export const demoLegalPages: LegalPageView[] = [
  {
    id: "legal-confidentialitate",
    title: "Politica de confidențialitate",
    slug: "politica-de-confidentialitate",
    isModelContent: true,
    body: [
      ...headingWithParagraphs("Ce date colectăm", [
        "Colectăm datele pe care ni le oferi voluntar prin formularele de programare și de înscriere la cursuri: nume, telefon, email (opțional) și detaliile solicitării tale.",
      ]),
      ...headingWithParagraphs("Cum folosim datele", [
        "Folosim aceste date exclusiv pentru a răspunde solicitării tale de programare sau înscriere și pentru a te contacta în legătură cu aceasta.",
      ]),
      ...headingWithParagraphs("Drepturile tale", [
        "Ai dreptul de a solicita accesul, rectificarea sau ștergerea datelor tale personale, contactându-ne la adresa de email afișată pe site.",
      ]),
    ],
  },
  {
    id: "legal-termeni",
    title: "Termeni și condiții",
    slug: "termeni-si-conditii",
    isModelContent: true,
    body: [
      ...headingWithParagraphs("Utilizarea site-ului", [
        "Acest site are scop informativ și de programare pentru serviciile și cursurile oferite de Alexandra Make Up Studio.",
      ]),
      ...headingWithParagraphs("Programări și anulări", [
        "Solicitările de programare transmise prin site nu constituie o confirmare fermă până la contactarea directă de către studio.",
      ]),
    ],
  },
  {
    id: "legal-cookies",
    title: "Politica de cookies",
    slug: "politica-cookies",
    isModelContent: true,
    body: [
      ...headingWithParagraphs("Ce sunt cookie-urile", [
        "Cookie-urile sunt fișiere mici folosite pentru a îmbunătăți experiența ta pe site și pentru a înțelege modul în care este folosit site-ul.",
      ]),
      ...headingWithParagraphs("Ce cookie-uri folosim", [
        "Folosim cookie-uri de analiză (Vercel Analytics) doar după acordul tău, exprimat prin bannerul afișat la prima vizită.",
      ]),
    ],
  },
];

export const demoHomepage: HomepageView = {
  showManifest: true,
  showFace: true,
  showBridal: true,
  showOccasion: true,
  showBeforeAfter: true,
  showBeautyMotion: true,
  showAcademy: true,
  showPortfolio: true,
  showArtist: true,
  showFinalCta: true,
  showLocation: true,
  heroTitle: "MAKE-UP\nIS THE\nATTITUDE.",
  heroSubtitle: "Studio & Academy · Râmnicu Vâlcea",
  heroImage: img("hero-portrait.svg", "Machiaj editorial, studio Alexandra Make Up"),
  heroVideoEnabled: true,
  heroTextPosition: "bottom",
  heroOverlay: "medium",
  heroEditionCode: "AM / 01",
  heroMicrotext: "Beauty, technique, presence.",
  heroPrimaryCta: { label: "Rezervă experiența", href: "/programare", style: "primary" },
  heroSecondaryCta: { label: "Descoperă Academy", href: "/cursuri", style: "secondary" },
  introTitle: "Nu acoperim.\nNu schimbăm.\nDefinim.",
  introText:
    "Machiaj și tehnică gândite pentru trăsăturile tale reale — nu pentru un tipar de Instagram.",
  introImage: img("about-portrait.svg", "Alexandra, fondatoarea studioului"),
  servicesTitle: "Servicii de machiaj",
  servicesIntro: "Machiaj profesional pentru ocaziile care contează cu adevărat.",
  editorialTitle: "NOT A MASK.\nA SIGNATURE.",
  editorialText: paragraphsToBlocks([
    "Studioul Alexandra Make Up este gândit ca un spațiu liniștit, luminos și primitor, unde fiecare programare începe cu o discuție scurtă, nu direct cu machiajul.",
    "Fiecare produs este ales cu grijă, iar fiecare tehnică este adaptată tenului și trăsăturilor tale — pentru un rezultat care arată impecabil, dar simți că ești tot tu.",
  ]),
  editorialImage: img("editorial-story.svg", "Machiaj editorial, detaliu close-up"),
  bridalSceneTitle: "BRIDAL, REIMAGINED",
  bridalSceneTagline: "Soft in daylight. Unforgettable after dark.",
  occasionSceneTitle: "YOUR MOMENT. AMPLIFIED.",
  occasionSceneTagline: "Your face. Your moment. Turned all the way up.",
  detailGallery: [
    img("detail-eyes.svg", "Detaliu machiaj de ochi"),
    img("detail-lips.svg", "Detaliu machiaj de buze"),
    img("detail-brushes.svg", "Detaliu pensule profesionale de machiaj"),
  ],
  coursesTitle: "Cursuri de make-up",
  coursesIntro: "Learn the technique. Develop the eye. Build your signature.",
  academySelectedCourses: [],
  galleryTitle: "Din portofoliu",
  gallerySubtitle: "O selecție de machiaje reale, din studio.",
  portfolioSelectedItems: [],
  processTitle: "Cum decurge o programare",
  processSteps: [
    {
      title: "Trimiți o solicitare",
      description: "Completezi formularul de programare cu detaliile evenimentului tău.",
    },
    {
      title: "Confirmăm împreună detaliile",
      description: "Stabilim ora, serviciul și eventualele preferințe.",
    },
    { title: "Te bucuri de machiajul tău", description: "Vii în studio și te lași pe mâini bune." },
  ],
  instagramTitle: "Urmărește-mă pe Instagram",
  finalCtaTitle: "READY TO BE\nUNFORGETTABLE?",
  finalCtaText: "Alexandra Make Up · Regina Maria nr. 7 · Râmnicu Vâlcea",
  beforeAfterTitle: "Înainte și după",
  beforeAfterIntro: "Transformări reale, gândite pentru fiecare tip de eveniment.",
  beforeAfterPairs: [
    {
      label: "Machiaj de ocazie",
      before: img("before-1.svg", "Înainte de machiaj"),
      after: img("after-1.svg", "După machiaj"),
    },
  ],
};
