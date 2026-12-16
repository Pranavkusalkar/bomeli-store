import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, maxLength) : "";
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.get("host")) {
        return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
    }
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "Your review is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid review." }, { status: 400 });
  }

  // Quietly accept honeypot submissions without storing them.
  if (cleanText(body.website, 200)) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const name = cleanText(body.name, 40);
  const city = cleanText(body.city, 40);
  const review = typeof body.review === "string" ? body.review.trim() : "";
  const rating = Number(body.rating);

  if (name.length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(name)) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (city && !/^[\p{L}\p{M} .'-]+$/u.test(city)) {
    return NextResponse.json({ error: "Please enter a valid city." }, { status: 400 });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please choose a rating from 1 to 5 stars." }, { status: 400 });
  }
  if (review.length < 15 || review.length > 1000) {
    return NextResponse.json({ error: "Your review must be between 15 and 1,000 characters." }, { status: 400 });
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const apiKey = process.env.FIREBASE_WEB_API_KEY;
  if (!projectId || !apiKey) {
    return NextResponse.json({ error: "Review submissions are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const fields: Record<string, unknown> = {
    name: { stringValue: name },
    city: { stringValue: city },
    rating: { integerValue: String(rating) },
    review: { stringValue: review },
    status: { stringValue: "pending" },
    createdAt: { timestampValue: new Date().toISOString() },
  };

  try {
    const endpoint = new URL(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/customerReviews`
    );
    endpoint.searchParams.set("documentId", crypto.randomUUID());
    endpoint.searchParams.set("key", apiKey);

    const firestoreResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
      cache: "no-store",
    });

    if (!firestoreResponse.ok) {
      // Keep provider details out of the public response.
      console.error("Firestore review write failed:", firestoreResponse.status);
      return NextResponse.json({ error: "We couldn't save your review just now. Please try again later." }, { status: 503 });
    }

    return NextResponse.json(
      { success: true, message: "Your review has been received for moderation." },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ error: "We couldn't submit your review. Please try again later." }, { status: 503 });
  }
}
