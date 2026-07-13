export interface SanityImageRef {
  asset?: {
    _ref: string;
    _type: "reference";
  };
  hotspot?: { x: number; y: number; height: number; width: number };
}

export interface Figure {
  image: SanityImageRef;
  alt: string;
  caption?: string;
}

export interface CtaButton {
  label: string;
  href: string;
  style?: "primary" | "secondary";
}

export interface Seo {
  seoTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImageRef;
  noIndex?: boolean;
}

export type PortableTextBlock = Record<string, unknown>;

export interface Service {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: PortableTextBlock[];
  benefits?: string[];
  included?: string[];
  recommendations?: string[];
  price: number;
  currency?: string;
  pricePrefix?: string;
  duration: string;
  order?: number;
  featured?: boolean;
  active?: boolean;
  mainImage: Figure;
  secondaryImage?: Figure;
  video?: { asset?: { url?: string } };
  beforeImage?: Figure;
  afterImage?: Figure;
  gallery?: Figure[];
  seo?: Seo;
}

export type CourseStatus =
  | "disponibil"
  | "locuri_limitate"
  | "grupa_completa"
  | "in_pregatire"
  | "indisponibil";

export interface CourseModule {
  title: string;
  description?: string;
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  shortDescription: string;
  fullDescription?: PortableTextBlock[];
  benefits?: string[];
  included?: string[];
  kitItems?: string[];
  requirements?: string[];
  curriculum?: CourseModule[];
  price: number;
  promoPrice?: number;
  currency?: string;
  duration: string;
  format: string;
  level?: string;
  totalSeats?: number;
  availableSeats?: number;
  nextStartDate?: string;
  status: CourseStatus;
  ctaLabel?: string;
  order?: number;
  featured?: boolean;
  active?: boolean;
  testimonial?: Testimonial;
  mainImage: Figure;
  video?: { asset?: { url?: string } };
  gallery?: Figure[];
  seo?: Seo;
}

export interface PortfolioCategory {
  _id: string;
  title: string;
  slug: string;
  order?: number;
}

export interface PortfolioItem {
  _id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  makeupType?: string;
  description?: string;
  photographer?: string;
  model?: string;
  date?: string;
  order?: number;
  featured?: boolean;
  active?: boolean;
  mainImage: Figure;
  video?: { asset?: { url?: string } };
  additionalImages?: Figure[];
}

export interface Testimonial {
  _id: string;
  clientName: string;
  quote: string;
  rating?: number;
  context?: string;
  photo?: Figure;
  isDemoContent?: boolean;
  order?: number;
  active?: boolean;
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
  active?: boolean;
}

export interface LegalPage {
  _id: string;
  title: string;
  slug: string;
  lastUpdated?: string;
  isModelContent?: boolean;
  body: PortableTextBlock[];
}

export interface ProcessStep {
  title: string;
  description?: string;
}

export interface BeforeAfterPair {
  label?: string;
  description?: string;
  before: Figure;
  after: Figure;
}

export interface Homepage {
  showManifest?: boolean;
  showFace?: boolean;
  showBridal?: boolean;
  showOccasion?: boolean;
  showBeforeAfter?: boolean;
  showBeautyMotion?: boolean;
  showAcademy?: boolean;
  showPortfolio?: boolean;
  showArtist?: boolean;
  showFinalCta?: boolean;
  showLocation?: boolean;
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: Figure;
  heroImageMobile?: Figure;
  heroVideo?: { asset?: { url?: string } };
  heroVideoMobile?: { asset?: { url?: string } };
  heroVideoEnabled?: boolean;
  heroTextPosition?: "bottom" | "center";
  heroOverlay?: "light" | "medium" | "dark";
  heroEditionCode?: string;
  heroMicrotext?: string;
  heroPrimaryCta?: CtaButton;
  heroSecondaryCta?: CtaButton;
  introTitle?: string;
  introText?: string;
  introImage?: Figure;
  servicesTitle?: string;
  servicesIntro?: string;
  editorialTitle?: string;
  editorialText?: PortableTextBlock[];
  editorialImage?: Figure;
  bridalSceneTitle?: string;
  bridalSceneTagline?: string;
  occasionSceneTitle?: string;
  occasionSceneTagline?: string;
  detailGallery?: Figure[];
  coursesTitle?: string;
  coursesIntro?: string;
  academyVideo?: { asset?: { url?: string } };
  academyImage?: Figure;
  academySelectedCourses?: Course[];
  galleryTitle?: string;
  gallerySubtitle?: string;
  portfolioSelectedItems?: PortfolioItem[];
  processTitle?: string;
  processSteps?: ProcessStep[];
  instagramTitle?: string;
  finalCtaTitle?: string;
  finalCtaText?: string;
  finalCtaImage?: Figure;
  finalCtaVideo?: { asset?: { url?: string } };
  beforeAfterTitle?: string;
  beforeAfterIntro?: string;
  beforeAfterPairs?: BeforeAfterPair[];
  seo?: Seo;
}

export interface AboutValue {
  title: string;
  description?: string;
}

export interface AboutPage {
  pageTitle?: string;
  intro?: string;
  story?: PortableTextBlock[];
  values?: AboutValue[];
  studioDescription?: PortableTextBlock[];
  portrait?: Figure;
  portraitSecondary?: Figure;
  signatureImage?: Figure;
  behindTheScenesVideo?: { asset?: { url?: string } };
  studioGallery?: Figure[];
  seo?: Seo;
}

export interface ContactInfo {
  businessName: string;
  city: string;
  phone: string;
  whatsapp: string;
  whatsappMessage?: string;
  email?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  address: string;
  county?: string;
  googleMapsUrl?: string;
  mapLatitude?: number;
  mapLongitude?: number;
  locationImage?: Figure;
  scheduleNote?: string;
}

export interface SiteSettings {
  wordmark: string;
  tagline?: string;
  logo?: SanityImageRef;
  defaultOgImage?: SanityImageRef;
  showWhatsappButton?: boolean;
  showCookieBanner?: boolean;
  analyticsEnabled?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Navigation {
  links: NavLink[];
  primaryCtaLabel?: string;
}

export interface Footer {
  footerText?: string;
  links: NavLink[];
  copyrightText?: string;
}

export interface SeoDefaults {
  titleTemplate?: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords?: string[];
  twitterHandle?: string;
  googleSiteVerification?: string;
}
