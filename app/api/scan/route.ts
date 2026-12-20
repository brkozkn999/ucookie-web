import { after } from "next/server";
import { foreign, limiter, reply } from "@/lib/guard";
import { isEmail, sendLead } from "@/lib/lead";
import { parseSite, scanSite } from "@/lib/scan";
import { isHuman } from "@/lib/turnstile";

const limits = { site: 200, name: 120, email: 200, phone: 40 } as const;
type Field = keyof typeof limits;

const limited = limiter(8, 10 * 60 * 1000);
const STATUS = { site: 400, notfound: 404, refused: 422, unreachable: 422 } as const;

export async function POST(request: Request) {
  if (foreign(request)) return reply(403, "origin");
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return reply(400, "body");

  const data = {} as Record<Field, string>;
  for (const field of Object.keys(limits) as Field[]) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (value.length > limits[field]) return reply(400, field);
    data[field] = value;
  }
  const site = parseSite(data.site);
  if (!site) return reply(400, "site");
  if (!data.name) return reply(400, "name");
  if (!isEmail(data.email)) return reply(400, "email");
  if (body.company) return reply(400, "robot");
  if (limited(request)) return reply(429, "limit");
  if (!(await isHuman(body.token, request.headers.get("cf-connecting-ip")))) return reply(400, "robot");

  const result = await scanSite(site);
  if (result !== "notfound") {
    const message = typeof result === "string" ? result : result.services.map((item) => item.name).join(", ");
    after(async () => {
      const code = await sendLead({ source: "ucookie-web-scan", lang: body.lang === "en" ? "en" : "tr", ...data, message });
      if (code !== "ok") console.error(`scan lead not sent: ${code}`);
    });
  }
  return typeof result === "string" ? reply(STATUS[result], result) : Response.json({ code: "ok", ...result }, { headers: { "Cache-Control": "no-store" } });
}
