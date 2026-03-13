import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Storyblok calls this endpoint via webhook when content is published.
// Configure the webhook in Storyblok: Settings → Webhooks → Published
// URL: https://yourdomain.com/api/revalidate?secret=YOUR_SECRET
export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (!process.env.STORYBLOK_WEBHOOK_SECRET || secret !== process.env.STORYBLOK_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    // Optionally read the Storyblok webhook payload to revalidate only what changed
    const body = await request.json().catch(() => null);
    const storySlug: string | undefined = body?.story?.full_slug;

    if (storySlug?.startsWith("projects/")) {
      revalidateTag("projects", { expire: 3600 });
    } else {
      // Fallback: revalidate everything we cache
      revalidateTag("projects", { expire: 3600 });
    }

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch {
    return NextResponse.json({ message: "Revalidation failed" }, { status: 500 });
  }
}
