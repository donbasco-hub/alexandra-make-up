import { createClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

// The Sanity client constructor validates `projectId` eagerly, even before any
// request is made. When no project is configured, substitute a syntactically
// valid placeholder so the app can still build and run — `sanityFetch` (and the
// form actions) already skip using these clients entirely via `isSanityConfigured`.
const effectiveProjectId = isSanityConfigured ? projectId : "placeholder";

export const client = createClient({
  projectId: effectiveProjectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

export const previewClient = createClient({
  projectId: effectiveProjectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "previewDrafts",
  token: process.env.SANITY_API_READ_TOKEN,
  stega: {
    enabled: true,
    studioUrl: "/studio",
  },
});

export function getClient(preview: boolean) {
  return preview ? previewClient : client;
}

/** Server-only client with write access, used to record form submissions. Never import from client components. */
export const writeClient = createClient({
  projectId: effectiveProjectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});
