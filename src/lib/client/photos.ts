"use client";

const KEY = "natal.photos";

/**
 * The photo URLs for the memory and puzzle games, from `/api/photos`. The last list is kept in
 * localStorage so the games still work offline (the service worker keeps the images themselves).
 */
export async function loadPhotoList(): Promise<string[]> {
  try {
    const r = await fetch("/api/photos", { cache: "no-store" });
    if (r.ok) {
      const { photos } = (await r.json()) as { photos: string[] };
      try {
        localStorage.setItem(KEY, JSON.stringify(photos));
      } catch {
        /* ignore */
      }
      return photos;
    }
  } catch {
    /* offline — fall back to the last list */
  }
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
