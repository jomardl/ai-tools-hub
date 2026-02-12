import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { toolSlug, affiliateId, page, timestamp } = body;

    // Log affiliate click - in production, send to analytics service
    console.log("[affiliate-click]", {
      toolSlug,
      affiliateId,
      page,
      timestamp,
      userAgent: request.headers.get("user-agent"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
