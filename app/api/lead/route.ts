import { NextResponse } from "next/server";

type LeadPayload = {
  fullName: string;
  phone: string;
  email: string;
  plotSize: string;
  budget: string;
  notes?: string;
  page: string;
  formLocation: string;
};

function isValidLead(body: unknown): body is LeadPayload {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.fullName === "string" &&
    b.fullName.trim().length > 0 &&
    typeof b.phone === "string" &&
    b.phone.replace(/\D/g, "").length >= 7 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.plotSize === "string" &&
    b.plotSize.length > 0 &&
    typeof b.budget === "string" &&
    b.budget.length > 0
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidLead(body)) {
    return NextResponse.json({ error: "Missing or invalid required fields." }, { status: 422 });
  }

  // TODO: Forward the validated lead to a CRM / email service / Google Sheet here.
  // Kept as a server-side console log placeholder so no third-party integration
  // is silently assumed. Replace before production launch.
  console.log("New Huzoom Lands lead:", {
    ...body,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
