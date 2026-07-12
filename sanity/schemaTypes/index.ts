import type { SchemaTypeDefinition } from "sanity";

import { ctaButton } from "./objects/ctaButton";
import { figure } from "./objects/figure";
import { seo } from "./objects/seo";

import { course } from "./documents/course";
import { faq } from "./documents/faq";
import { formSubmission } from "./documents/formSubmission";
import { legalPage } from "./documents/legalPage";
import { portfolioCategory } from "./documents/portfolioCategory";
import { portfolioItem } from "./documents/portfolioItem";
import { service } from "./documents/service";
import { testimonial } from "./documents/testimonial";

import { aboutPage } from "./singletons/aboutPage";
import { contactInfo } from "./singletons/contactInfo";
import { footer } from "./singletons/footer";
import { homepage } from "./singletons/homepage";
import { navigation } from "./singletons/navigation";
import { seoDefaults } from "./singletons/seoDefaults";
import { siteSettings } from "./singletons/siteSettings";

export const singletonTypes = new Set([
  "homepage",
  "aboutPage",
  "contactInfo",
  "siteSettings",
  "navigation",
  "footer",
  "seoDefaults",
]);

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Singletons
    homepage,
    aboutPage,
    contactInfo,
    siteSettings,
    navigation,
    footer,
    seoDefaults,
    // Documents
    service,
    course,
    portfolioCategory,
    portfolioItem,
    testimonial,
    faq,
    legalPage,
    formSubmission,
    // Objects
    seo,
    figure,
    ctaButton,
  ],
};
