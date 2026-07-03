export type LeadPayload = {
  source: "business_breakfast_landing";
  name: string;
  phoneOrTelegram: string;
  businessSector: string;
  revenueRange?: string;
  mainProblem?: string;
  goal?: string;
  comment?: string;
  pageUrl?: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
  };
  createdAt: string;
};

export function validateLeadPayload(payload: LeadPayload) {
  const errors: string[] = [];

  if (payload.source !== "business_breakfast_landing") {
    errors.push("Invalid source");
  }

  if (!payload.name?.trim()) {
    errors.push("Name is required");
  }

  if (!payload.phoneOrTelegram?.trim()) {
    errors.push("Phone or Telegram is required");
  }

  if (!payload.businessSector?.trim()) {
    errors.push("Business sector is required");
  }

  if (!payload.createdAt || Number.isNaN(Date.parse(payload.createdAt))) {
    errors.push("Valid createdAt is required");
  }

  return errors;
}

export async function submitLead(payload: LeadPayload) {
  const errors = validateLeadPayload(payload);

  if (errors.length > 0) {
    throw new Error(errors.join(", "));
  }

  const directWebhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;
  const endpoint = directWebhookUrl || "/api/lead";

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Lead submit failed: ${response.status}`);
  }

  return response;
}
