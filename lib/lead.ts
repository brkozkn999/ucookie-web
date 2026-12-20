export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const sendLead = async (data: Record<string, string>) => {
  const target = process.env.CONTACT_WEBHOOK_URL;
  if (!target) return "unconfigured";
  const sent = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return sent?.ok ? "ok" : "delivery";
};
