import { foreign, limiter, reply } from "@/lib/guard";
import { isEmail, sendLead } from "@/lib/lead";
import { isHuman } from "@/lib/turnstile";

const limits = { name: 120, email: 200, phone: 40, site: 200, message: 4000 } as const;
type Field = keyof typeof limits;

const limited = limiter(5, 10 * 60 * 1000);

export async function POST(request: Request) {
  if (foreign(request)) return reply(403, "origin");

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
  if (!isEmail(data.email)) return reply(400, "email");
  if (!data.message) return reply(400, "message");

  if (limited(request)) return reply(429, "limit");
  if (!(await isHuman(body.token, request.headers.get("cf-connecting-ip")))) return reply(400, "robot");

  const code = await sendLead({ source: "ucookie-web", lang: body.lang === "en" ? "en" : "tr", ...data });
  return reply(code === "ok" ? 200 : code === "unconfigured" ? 503 : 502, code);
}
