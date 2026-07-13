export interface DisplayImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface CtaButtonView {
  label: string;
  href: string;
  style?: "primary" | "secondary";
}

export interface SeoView {
  title?: string;
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface ServiceView {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: unknown[];
  benefits: string[];
  included: string[];
  recommendations: string[];
  price: number;
  currency: string;
  pricePrefix?: string;
  duration: string;
  featured: boolean;
  mainImage: DisplayImage;
  secondaryImage?: DisplayImage;
  videoUrl?: string;
  beforeImage?: DisplayImage;
  afterImage?: DisplayImage;
  gallery: DisplayImage[];
  seo?: SeoView;
}

export type CourseStatus =
  | "disponibil"
  | "locuri_limitate"
  | "grupa_completa"
  | "in_pregatire"
  | "indisponibil";

export interface CourseModuleView {
  title: string;
  description?: string;
}

export interface TestimonialView {
  id: string;
  clientName: string;
  quote: string;
  rating: number;
  context?: string;
  photo?: DisplayImage;
  isDemoContent: boolean;
}

export interface CourseView {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  shortDescription: string;
  fullDescription?: unknown[];
  benefits: string[];
  included: string[];
  kitItems: string[];
  requirements: string[];
  curriculum: CourseModuleView[];
  price: number;
  promoPrice?: number;
  currency: string;
  duration: string;
  format: string;
  level?: string;
  totalSeats?: number;
  availableSeats?: number;
  nextStartDate?: string;
  status: CourseStatus;
  ctaLabel: string;
  featured: boolean;
  testimonial?: TestimonialView;
  mainImage: DisplayImage;
  videoUrl?: string;
  gallery: DisplayImage[];
  seo?: SeoView;
}

export interface PortfolioItemView {
  id: string;
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  makeupType?: string;
  description?: string;
  photographer?: string;
  model?: string;
  date?: string;
  featured: boolean;
  mainImage: DisplayImage;
  videoUrl?: string;
  additionalImages: DisplayImage[];
}

export interface PortfolioCategoryView {
  id: string;
  title: string;
  slug: string;
}

export interface FaqView {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface LegalPageView {
  id: string;
  title: string;
  slug: string;
  lastUpdated?: string;
  isModelContent: boolean;
  body: unknown[];
}

export interface ProcessStepView {
  title: string;
  description?: string;
}

export interface BeforeAfterPairView {
  label?: string;
  description?: string;
  before: DisplayImage;
  after: DisplayImage;
}

export interface HomepageView {
  showManifest: boolean;
  showFace: boolean;
  showBridal: boolean;
  showOccasion: boolean;
  showBeforeAfter: boolean;
  showBeautyMotion: boolean;
  showAcademy: boolean;
  showPortfolio: boolean;
  showArtist: boolean;
  showFinalCta: boolean;
  showLocation: boolean;
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: DisplayImage;
  heroImageMobile?: DisplayImage;
  heroVideoUrl?: string;
  heroVideoMobileUrl?: string;
  heroVideoEnabled: boolean;
  heroTextPosition: "bottom" | "center";
  heroOverlay: "light" | "medium" | "dark";
  heroEditionCode?: string;
  heroMicrotext?: string;
  heroPrimaryCta: CtaButtonView;
  heroSecondaryCta: CtaButtonView;
  introTitle?: string;
  introText?: string;
  introImage?: DisplayImage;
  servicesTitle: string;
  servicesIntro?: string;
  editorialTitle: string;
  editorialText?: unknown[];
  editorialImage?: DisplayImage;
  bridalSceneTitle?: string;
  bridalSceneTagline?: string;
  occasionSceneTitle?: string;
  occasionSceneTagline?: string;
  detailGallery: DisplayImage[];
  coursesTitle: string;
  coursesIntro?: string;
  academyVideoUrl?: string;
  academyImage?: DisplayImage;
  academySelectedCourses: CourseView[];
  galleryTitle: string;
  gallerySubtitle?: string;
  portfolioSelectedItems: PortfolioItemView[];
  processTitle: string;
  processSteps: ProcessStepView[];
  instagramTitle: string;
  finalCtaTitle: string;
  finalCtaText?: string;
  finalCtaImage?: DisplayImage;
  finalCtaVideoUrl?: string;
  beforeAfterTitle: string;
  beforeAfterIntro?: string;
  beforeAfterPairs: BeforeAfterPairView[];
  seo?: SeoView;
}

export interface AboutValueView {
  title: string;
  description?: string;
}

export interface AboutPageView {
  pageTitle: string;
  intro?: string;
  story?: unknown[];
  values: AboutValueView[];
  studioDescription?: unknown[];
  portrait?: DisplayImage;
  portraitSecondary?: DisplayImage;
  signatureImage?: DisplayImage;
  behindTheScenesVideoUrl?: string;
  studioGallery: DisplayImage[];
  seo?: SeoView;
}

export interface ContactInfoView {
  businessName: string;
  city: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  /** Optional on purpose: we never invent a business email — stays unset until a real one is supplied in Sanity. */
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
  locationImage?: DisplayImage;
  scheduleNote?: string;
  isPlaceholder: boolean;
}

export interface SiteSettingsView {
  wordmark: string;
  tagline?: string;
  logo?: DisplayImage;
  defaultOgImage?: string;
  showWhatsappButton: boolean;
  showCookieBanner: boolean;
  analyticsEnabled: boolean;
}

export interface NavLinkView {
  label: string;
  href: string;
}

export interface NavigationView {
  links: NavLinkView[];
  primaryCtaLabel: string;
}

export interface FooterView {
  footerText?: string;
  links: NavLinkView[];
  copyrightText: string;
}

export interface SeoDefaultsView {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
  twitterHandle?: string;
  googleSiteVerification?: string;
}
