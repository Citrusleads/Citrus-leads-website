import { sql } from "@/lib/db";
import { validateInquiry, type InquiryInput } from "@/lib/inquiry";

const MAX_BODY_BYTES = 8_192;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 8;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function allowRequest(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  const lengthHeader = request.headers.get("content-length");
  if (lengthHeader && Number(lengthHeader) > MAX_BODY_BYTES) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }

  if (!allowRequest(clientKey(request))) {
    return Response.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return Response.json({ error: "Request is too large." }, { status: 413 });
    }
    payload = JSON.parse(raw) as unknown;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const input: InquiryInput = {
    name: asString(body.name),
    companyName: asString(body.companyName),
    phone: asString(body.phone),
    email: asString(body.email),
    serviceArea: asString(body.serviceArea),
    monthlyLeadGoal: asString(body.monthlyLeadGoal),
    website: asString(body.website),
  };

  // Hidden field: bots fill it, people leave it empty.
  if (input.website && input.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const result = validateInquiry(input);
  if (!result.ok) {
    return Response.json({ error: "Check the highlighted fields.", errors: result.errors }, { status: 400 });
  }

  try {
    await sql(
      `insert into inquiries (name, company_name, phone, email, service_area, monthly_lead_goal)
       values ($1, $2, $3, $4, $5, $6)`,
      [
        result.data.name,
        result.data.companyName,
        result.data.phone,
        result.data.email,
        result.data.serviceArea,
        result.data.monthlyLeadGoal,
      ],
    );
  } catch {
    return Response.json(
      { error: "We could not save your request. Call (321) 749-0116 or email kenny@citrusleads.com." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true, name: result.data.name });
}
