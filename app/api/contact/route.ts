const limits = { name: 120, email: 200, phone: 40, site: 200, message: 4000 } as const;
type Field = keyof typeof limits;

const WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const recent = new Map<string, number[]>();

const limited = (key: string) => {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < WINDOW);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_REQUESTS;
};

const reply = (status: number, code: string) => Response.json({ code }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply(403, "origin");

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, "body");
  if (body.company) return reply(200, "ok");

  const data = {} as Record<Field, string>;
  for (const field of Object.keys(limits) as Field[]) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (value.length > limits[field]) return reply(400, field);
    data[field] = value;
  }
  if (!data.name) return reply(400, "name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply(400, "email");
  if (!data.message) return reply(400, "message");

  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(client)) return reply(429, "limit");

  const target = process.env.CONTACT_WEBHOOK_URL;
  if (!target) return reply(503, "unconfigured");

  const sent = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source: "ucookie-web", lang: body.lang === "en" ? "en" : "tr", ...data }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);

  return sent?.ok ? reply(200, "ok") : reply(502, "delivery");
}
