import { DEFAULT_CONTENT } from "./config";

const CONTENT_KEY = "cakespath:content";

export type SiteContent = typeof DEFAULT_CONTENT;

// KV is optional — until a Vercel KV store is connected, the site runs
// perfectly well on DEFAULT_CONTENT. This keeps local dev and first deploy
// working with zero setup.
async function getKv() {
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return null;
  }
  try {
    const { kv } = await import("@vercel/kv");
    return kv;
  } catch {
    return null;
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  const kv = await getKv();
  if (!kv) return DEFAULT_CONTENT;
  try {
    const stored = await kv.get<Partial<SiteContent>>(CONTENT_KEY);
    return { ...DEFAULT_CONTENT, ...(stored || {}) };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export async function saveSiteContent(partial: Partial<SiteContent>): Promise<SiteContent> {
  const kv = await getKv();
  const current = await getSiteContent();
  const merged = { ...current, ...partial };
  if (kv) {
    await kv.set(CONTENT_KEY, merged);
  }
  return merged;
}
