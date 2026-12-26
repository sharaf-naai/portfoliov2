import { createHash } from "node:crypto";
import { studio } from "@/lib/content";
import { invalidField } from "@/lib/inquiry";

// Per-instance fallback. Enforce a shared limit at the edge for multi-instance deployments.
const attempts = new Map<string, number>();
let reset = 0;
function limited(request: Request) {
  if (Date.now() >= reset) {
    attempts.clear();
    reset = Date.now() + 60_000;
  }
  const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") : null;
  const key = ip || "shared";
  const count = (attempts.get(key) ?? 0) + 1;
  attempts.set(key, count);
  return count > (ip ? 5 : 30);
}

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ accepted: false }, { status });
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  if (limited(request)) return fail(429);
  const reader = request.body?.getReader();
  if (!reader) return fail(400);
  let data;
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let bytes = 0, json = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32768) {
        await reader.cancel();
        return fail(413);
      }
      json += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(json + decoder.decode());
  } catch {
    return fail(400);
  }
  if (!data || data.website || invalidField(data)) return fail(422);
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  if (!key || !from) return fail(503);

  const body = JSON.stringify({
    from, to: [studio.email], reply_to: data.email,
    subject: "HONOR Web Studios — Project inquiry",
    text: `${data.name.trim()} <${data.email}>\n\n${data.project.trim()}`,
  });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", body, signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${key}`, "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
    });
    if (!response.ok) return fail(502);
    const receipt = await response.json();
    if (typeof receipt?.id !== "string" || !receipt.id.trim()) return fail(502);
    return Response.json({ accepted: true });
  } catch {
    return fail(502);
  }
}
