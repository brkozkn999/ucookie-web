export const reply = (status: number, code: string) => Response.json({ code }, { status });

export const foreign = (request: Request) => {
  const origin = request.headers.get("origin");
  return !!origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"));
};

export const limiter = (max: number, span: number) => {
  const recent = new Map<string, number[]>();
  return (request: Request) => {
    const key = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
    const now = Date.now();
    if (recent.size > 5000) recent.clear();
    const hits = (recent.get(key) ?? []).filter((time) => now - time < span);
    hits.push(now);
    recent.set(key, hits);
    return hits.length > max;
  };
};
