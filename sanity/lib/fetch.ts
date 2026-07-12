import { draftMode } from "next/headers";

import { isSanityConfigured } from "../env";
import { client, previewClient } from "./client";

interface SanityFetchOptions {
  query: string;
  params?: Record<string, unknown>;
  tags?: string[];
}

export async function sanityFetch<T>({
  query,
  params = {},
  tags,
}: SanityFetchOptions): Promise<T | null> {
  if (!isSanityConfigured) return null;

  try {
    const { isEnabled } = await draftMode();
    if (isEnabled) {
      return await previewClient.fetch<T>(query, params);
    }
    return await client.fetch<T>(query, params, {
      next: { tags, revalidate: 60 },
    });
  } catch (error) {
    console.error(`[sanity] fetch failed for query, falling back to demo data:`, error);
    return null;
  }
}

export async function isDraftModeEnabled() {
  const { isEnabled } = await draftMode();
  return isEnabled;
}
