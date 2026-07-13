import { siteUrl } from "@/lib/seo/site";
import type { ContactInfoView, CourseView, FaqView, ServiceView } from "@/types/content";

export function organizationJsonLd(contact: ContactInfoView) {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: contact.businessName,
    url: siteUrl,
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: contact.city,
      streetAddress: contact.address,
      ...(contact.county ? { addressRegion: contact.county } : {}),
      addressCountry: "RO",
    },
    ...(contact.mapLatitude && contact.mapLongitude
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: contact.mapLatitude,
            longitude: contact.mapLongitude,
          },
        }
      : {}),
    ...(contact.instagramUrl || contact.facebookUrl || contact.tiktokUrl
      ? {
          sameAs: [contact.instagramUrl, contact.facebookUrl, contact.tiktokUrl].filter(
            (url): url is string => Boolean(url),
          ),
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function courseJsonLd(course: CourseView) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription,
    provider: {
      "@type": "Organization",
      name: "Alexandra Make Up Studio",
      sameAs: siteUrl,
    },
    ...(course.nextStartDate
      ? {
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Onsite",
            startDate: course.nextStartDate,
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      price: course.promoPrice ?? course.price,
      priceCurrency: course.currency === "lei" ? "RON" : course.currency,
      availability:
        course.status === "disponibil" || course.status === "locuri_limitate"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
    },
  };
}

export function serviceJsonLd(service: ServiceView) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.shortDescription,
    provider: {
      "@type": "BeautySalon",
      name: "Alexandra Make Up Studio",
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: service.currency === "lei" ? "RON" : service.currency,
    },
  };
}

export function faqJsonLd(faqs: FaqView[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
