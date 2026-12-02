import { readdir } from "node:fs/promises";
import path from "node:path";
import { currentPlayer } from "@/lib/server/state";

/**
 * Lists the photos in `public/photos/` (made by `npm run assets:images`). They are personal, so
 * they stay out of git and are read at runtime instead of being baked into the bundle.
 */
export async function GET() {
  const me = await currentPlayer();
  if (!me) return Response.json({ error: "unauthorized" }, { status: 401 });
  const dir = path.join(/* turbopackIgnore: true */ process.cwd(), "public", "photos");
  const files = await readdir(dir).catch(() => [] as string[]);
  const photos = files
    .filter((f) => /\.webp$/i.test(f) && !f.startsWith("."))
    .sort()
    .map((f) => `/photos/${encodeURIComponent(f)}`);
  return Response.json({ photos }, { headers: { "Cache-Control": "no-store" } });
}
