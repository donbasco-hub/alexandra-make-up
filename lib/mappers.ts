import { toDisplayImage, toDisplayImageFromRaw } from "@/lib/images";
import type {
  AboutPage,
  Course,
  Faq,
  Footer,
  Homepage,
  LegalPage,
  Navigation,
  PortfolioItem,
  Seo,
  Service,
  SeoDefaults,
  SiteSettings,
  Testimonial,
} from "@/types/sanity";
import type {
  AboutPageView,
  CourseStatus,
  CourseView,
  FaqView,
  FooterView,
  HomepageView,
  LegalPageView,
  NavigationView,
  PortfolioItemView,
  SeoDefaultsView,
  SeoView,
  ServiceView,
  SiteSettingsView,
  TestimonialView,
} from "@/types/content";

/** Adapts the enrollment CTA to the course's status when Alexandra hasn't set a custom label. */
function defaultCourseCtaLabel(status: CourseStatus): string {
  switch (status) {
    case "grupa_completa":
      return "Intră pe lista de așteptare";
    case "in_pregatire":
      return "Anunță-mă la lansare";
    case "indisponibil":
      return "Indisponibil momentan";
    default:
      return "Solicită înscrierea";
  }
}

export function mapSeo(seo: Seo | undefined): SeoView | undefined {
  if (!seo) return undefined;
  return {
    title: seo.seoTitle,
    description: seo.metaDescription,
    ogImage: seo.ogImage?.asset?._ref
      ? toDisplayImageFromRaw(seo.ogImage, "Imagine social media").src
      : undefined,
    noIndex: seo.noIndex,
  };
}

export function mapService(s: Service): ServiceView {
  return {
    id: s._id,
    name: s.name,
    slug: s.slug,
    shortDescription: s.shortDescription,
    longDescription: s.longDescription,
    benefits: s.benefits ?? [],
    included: s.included ?? [],
    recommendations: s.recommendations ?? [],
    price: s.price,
    currency: s.currency ?? "lei",
    pricePrefix: s.pricePrefix,
    duration: s.duration,
    featured: Boolean(s.featured),
    mainImage: toDisplayImage(s.mainImage),
    secondaryImage: s.secondaryImage ? toDisplayImage(s.secondaryImage) : undefined,
    videoUrl: s.video?.asset?.url,
    beforeImage: s.beforeImage ? toDisplayImage(s.beforeImage) : undefined,
    afterImage: s.afterImage ? toDisplayImage(s.afterImage) : undefined,
    gallery: (s.gallery ?? []).map(toDisplayImage),
    seo: mapSeo(s.seo),
  };
}

export function mapTestimonial(t: Testimonial): TestimonialView {
  return {
    id: t._id,
    clientName: t.clientName,
    quote: t.quote,
    rating: t.rating ?? 5,
    context: t.context,
    photo: t.photo ? toDisplayImage(t.photo) : undefined,
    isDemoContent: Boolean(t.isDemoContent),
  };
}

export function mapCourse(c: Course): CourseView {
  return {
    id: c._id,
    title: c.title,
    slug: c.slug,
    subtitle: c.subtitle,
    shortDescription: c.shortDescription,
    fullDescription: c.fullDescription,
    benefits: c.benefits ?? [],
    included: c.included ?? [],
    kitItems: c.kitItems ?? [],
    requirements: c.requirements ?? [],
    curriculum: c.curriculum ?? [],
    price: c.price,
    promoPrice: c.promoPrice,
    currency: c.currency ?? "lei",
    duration: c.duration,
    format: c.format,
    level: c.level,
    totalSeats: c.totalSeats,
    availableSeats: c.availableSeats,
    nextStartDate: c.nextStartDate,
    status: c.status,
    ctaLabel: c.ctaLabel ?? defaultCourseCtaLabel(c.status),
    featured: Boolean(c.featured),
    testimonial: c.testimonial ? mapTestimonial(c.testimonial) : undefined,
    mainImage: toDisplayImage(c.mainImage),
    videoUrl: c.video?.asset?.url,
    gallery: (c.gallery ?? []).map(toDisplayImage),
    seo: mapSeo(c.seo),
  };
}

export function mapPortfolioItem(p: PortfolioItem): PortfolioItemView {
  return {
    id: p._id,
    title: p.title,
    slug: p.slug,
    category: p.category?.title ?? "",
    categorySlug: p.category?.slug ?? "",
    makeupType: p.makeupType,
    description: p.description,
    photographer: p.photographer,
    model: p.model,
    date: p.date,
    featured: Boolean(p.featured),
    mainImage: toDisplayImage(p.mainImage),
    videoUrl: p.video?.asset?.url,
    additionalImages: (p.additionalImages ?? []).map(toDisplayImage),
  };
}

export function mapFaq(f: Faq): FaqView {
  return { id: f._id, question: f.question, answer: f.answer, category: f.category };
}

export function mapLegalPage(l: LegalPage): LegalPageView {
  return {
    id: l._id,
    title: l.title,
    slug: l.slug,
    lastUpdated: l.lastUpdated,
    isModelContent: Boolean(l.isModelContent),
    body: l.body ?? [],
  };
}

export function mapHomepage(h: Homepage): HomepageView {
  return {
    showManifest: h.showManifest ?? true,
    showFace: h.showFace ?? true,
    showBridal: h.showBridal ?? true,
    showOccasion: h.showOccasion ?? true,
    showBeforeAfter: h.showBeforeAfter ?? true,
    showBeautyMotion: h.showBeautyMotion ?? true,
    showAcademy: h.showAcademy ?? true,
    showPortfolio: h.showPortfolio ?? true,
    showArtist: h.showArtist ?? true,
    showFinalCta: h.showFinalCta ?? true,
    showLocation: h.showLocation ?? true,
    heroTitle: h.heroTitle,
    heroSubtitle: h.heroSubtitle,
    heroImage: h.heroImage ? toDisplayImage(h.heroImage) : undefined,
    heroImageMobile: h.heroImageMobile ? toDisplayImage(h.heroImageMobile) : undefined,
    heroVideoUrl: h.heroVideo?.asset?.url,
    heroVideoMobileUrl: h.heroVideoMobile?.asset?.url,
    heroVideoEnabled: h.heroVideoEnabled ?? true,
    heroTextPosition: h.heroTextPosition ?? "bottom",
    heroOverlay: h.heroOverlay ?? "medium",
    heroEditionCode: h.heroEditionCode,
    heroMicrotext: h.heroMicrotext,
    heroPrimaryCta: h.heroPrimaryCta ?? { label: "Rezervă experiența", href: "/programare" },
    heroSecondaryCta: h.heroSecondaryCta ?? { label: "Descoperă Academy", href: "/cursuri" },
    introTitle: h.introTitle,
    introText: h.introText,
    introImage: h.introImage ? toDisplayImage(h.introImage) : undefined,
    servicesTitle: h.servicesTitle ?? "Servicii de machiaj",
    servicesIntro: h.servicesIntro,
    editorialTitle: h.editorialTitle ?? "Experiența din studio",
    editorialText: h.editorialText,
    editorialImage: h.editorialImage ? toDisplayImage(h.editorialImage) : undefined,
    bridalSceneTitle: h.bridalSceneTitle,
    bridalSceneTagline: h.bridalSceneTagline,
    occasionSceneTitle: h.occasionSceneTitle,
    occasionSceneTagline: h.occasionSceneTagline,
    detailGallery: (h.detailGallery ?? []).map(toDisplayImage),
    coursesTitle: h.coursesTitle ?? "Cursuri de make-up",
    coursesIntro: h.coursesIntro,
    academyVideoUrl: h.academyVideo?.asset?.url,
    academyImage: h.academyImage ? toDisplayImage(h.academyImage) : undefined,
    academySelectedCourses: (h.academySelectedCourses ?? []).map(mapCourse),
    galleryTitle: h.galleryTitle ?? "Din portofoliu",
    gallerySubtitle: h.gallerySubtitle,
    portfolioSelectedItems: (h.portfolioSelectedItems ?? []).map(mapPortfolioItem),
    processTitle: h.processTitle ?? "Cum decurge o programare",
    processSteps: h.processSteps ?? [],
    instagramTitle: h.instagramTitle ?? "Urmărește-mă pe Instagram",
    finalCtaTitle: h.finalCtaTitle ?? "Hai să pregătim machiajul perfect pentru tine.",
    finalCtaText: h.finalCtaText,
    finalCtaImage: h.finalCtaImage ? toDisplayImage(h.finalCtaImage) : undefined,
    finalCtaVideoUrl: h.finalCtaVideo?.asset?.url,
    beforeAfterTitle: h.beforeAfterTitle ?? "Înainte și după",
    beforeAfterIntro: h.beforeAfterIntro,
    beforeAfterPairs: (h.beforeAfterPairs ?? []).map((pair) => ({
      label: pair.label,
      description: pair.description,
      before: toDisplayImage(pair.before),
      after: toDisplayImage(pair.after),
    })),
    seo: mapSeo(h.seo),
  };
}

export function mapAboutPage(a: AboutPage): AboutPageView {
  return {
    pageTitle: a.pageTitle ?? "Despre Alexandra",
    intro: a.intro,
    story: a.story,
    values: a.values ?? [],
    studioDescription: a.studioDescription,
    portrait: a.portrait ? toDisplayImage(a.portrait) : undefined,
    portraitSecondary: a.portraitSecondary ? toDisplayImage(a.portraitSecondary) : undefined,
    signatureImage: a.signatureImage ? toDisplayImage(a.signatureImage) : undefined,
    behindTheScenesVideoUrl: a.behindTheScenesVideo?.asset?.url,
    studioGallery: (a.studioGallery ?? []).map(toDisplayImage),
    seo: mapSeo(a.seo),
  };
}

export function mapSiteSettings(s: SiteSettings): SiteSettingsView {
  return {
    wordmark: s.wordmark || "Alexandra Make Up",
    tagline: s.tagline,
    logo: s.logo ? toDisplayImageFromRaw(s.logo, s.wordmark || "Alexandra Make Up") : undefined,
    defaultOgImage: s.defaultOgImage
      ? toDisplayImageFromRaw(s.defaultOgImage, "Alexandra Make Up").src
      : undefined,
    showWhatsappButton: s.showWhatsappButton ?? true,
    showCookieBanner: s.showCookieBanner ?? true,
    analyticsEnabled: s.analyticsEnabled ?? true,
  };
}

export function mapNavigation(n: Navigation): NavigationView {
  return {
    links: n.links ?? [],
    primaryCtaLabel: n.primaryCtaLabel ?? "Programează-te",
  };
}

export function mapFooter(f: Footer): FooterView {
  return {
    footerText: f.footerText,
    links: f.links ?? [],
    copyrightText: f.copyrightText ?? "© Alexandra Make Up. Toate drepturile rezervate.",
  };
}

export function mapSeoDefaults(s: SeoDefaults): SeoDefaultsView {
  return {
    titleTemplate: s.titleTemplate ?? "%s | Alexandra Make Up",
    defaultTitle: s.defaultTitle,
    defaultDescription: s.defaultDescription,
    keywords: s.keywords ?? [],
    twitterHandle: s.twitterHandle,
    googleSiteVerification: s.googleSiteVerification,
  };
}
