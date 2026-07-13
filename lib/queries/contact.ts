import { sanityFetch } from "@/sanity/lib/fetch";
import { demoContactInfo } from "@/lib/demo-data";
import { toDisplayImage } from "@/lib/images";
import { mapsSearchHref } from "@/lib/utils";
import type { ContactInfo } from "@/types/sanity";
import type { ContactInfoView } from "@/types/content";

export async function getContactInfo(): Promise<ContactInfoView> {
  const data = await sanityFetch<ContactInfo>({
    query: `*[_type == "contactInfo"][0]{
      businessName, city, phone, whatsapp, whatsappMessage, email, instagramHandle, instagramUrl,
      facebookUrl, tiktokUrl, address, county, googleMapsUrl, mapLatitude, mapLongitude,
      locationImage, scheduleNote
    }`,
    tags: ["contactInfo"],
  });
  if (!data) return demoContactInfo;
  const looksLikePlaceholder =
    (data.phone ?? "").includes("XXX") ||
    (data.whatsapp ?? "").includes("xxx") ||
    (data.address ?? "").includes("de completat");
  const address = data.address || demoContactInfo.address;
  return {
    businessName: data.businessName || demoContactInfo.businessName,
    city: data.city || demoContactInfo.city,
    phone: data.phone || demoContactInfo.phone,
    whatsapp: data.whatsapp || demoContactInfo.whatsapp,
    whatsappMessage: data.whatsappMessage || demoContactInfo.whatsappMessage,
    email: data.email || undefined,
    instagramHandle: data.instagramHandle,
    instagramUrl: data.instagramUrl,
    facebookUrl: data.facebookUrl,
    tiktokUrl: data.tiktokUrl,
    address,
    county: data.county || demoContactInfo.county,
    googleMapsUrl: data.googleMapsUrl || mapsSearchHref(address),
    mapLatitude: data.mapLatitude,
    mapLongitude: data.mapLongitude,
    locationImage: data.locationImage ? toDisplayImage(data.locationImage) : demoContactInfo.locationImage,
    scheduleNote: data.scheduleNote || demoContactInfo.scheduleNote,
    isPlaceholder: looksLikePlaceholder,
  };
}
