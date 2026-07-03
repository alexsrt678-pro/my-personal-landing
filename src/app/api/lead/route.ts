import { type LeadPayload, validateLeadPayload } from "@/lib/submitLead";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const errors = validateLeadPayload(payload);

  if (errors.length > 0) {
    return NextResponse.json({ error: "Invalid payload", errors }, { status: 400 });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "LEAD_WEBHOOK_URL is not configured" },
      { status: 500 }
    );
  }

  const webhookResponse = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!webhookResponse.ok) {
    return NextResponse.json(
      { error: "Webhook rejected lead" },
      { status: webhookResponse.status }
    );
  }

  return NextResponse.json({ ok: true });
}
