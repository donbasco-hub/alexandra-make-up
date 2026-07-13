import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number, currency = "lei", prefix?: string) {
  const formatted = new Intl.NumberFormat("ro-RO").format(price);
  return `${prefix ? `${prefix} ` : ""}${formatted} ${currency}`;
}

/** Normalizes a Romanian phone number (local "07xx..." or intl "+40 7xx...") to bare E.164 digits. */
function digitsRo(phone: string) {
  const raw = phone.replace(/[^\d]/g, "");
  return raw.startsWith("0") ? `40${raw.slice(1)}` : raw;
}

export function whatsappHref(whatsapp: string, message?: string) {
  const digits = digitsRo(whatsapp);
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function telHref(phone: string) {
  return `tel:+${digitsRo(phone)}`;
}

export function mapsSearchHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function mapsDirectionsHref(address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}
