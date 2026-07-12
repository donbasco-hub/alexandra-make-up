import { sanityFetch } from "@/sanity/lib/fetch";
import { demoContactInfo } from "@/lib/demo-data";
import type { ContactInfo } from "@/types/sanity";
import type { ContactInfoView } from "@/types/content";

export async function getContactInfo(): Promise<ContactInfoView> {
  const data = await sanityFetch<ContactInfo>({
    query: `*[_type == "contactInfo"][0]{
      businessName, city, phone, whatsapp, email, instagramHandle, instagramUrl,
      address, googleMapsUrl, mapLatitude, mapLongitude, scheduleNote
    }`,
    tags: ["contactInfo"],
  });
  if (!data) return demoContactInfo;
  const looksLikePlaceholder =
    (data.phone ?? "").includes("XXX") ||
    (data.whatsapp ?? "").includes("xxx") ||
    (data.address ?? "").includes("de completat");
  return {
    businessName: data.businessName || demoContactInfo.businessName,
    city: data.city || demoContactInfo.city,
    phone: data.phone || demoContactInfo.phone,
    whatsapp: data.whatsapp || demoContactInfo.whatsapp,
    email: data.email || demoContactInfo.email,
    instagramHandle: data.instagramHandle,
    instagramUrl: data.instagramUrl,
    address: data.address || demoContactInfo.address,
    googleMapsUrl: data.googleMapsUrl,
    mapLatitude: data.mapLatitude,
    mapLongitude: data.mapLongitude,
    scheduleNote: data.scheduleNote || demoContactInfo.scheduleNote,
    isPlaceholder: looksLikePlaceholder,
  };
}
