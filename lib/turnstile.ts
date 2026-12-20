const VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const isHuman = async (token: unknown, ip: string | null) => {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const response = await fetch(VERIFY, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, ...(ip && { remoteip: ip }) }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  const body = await response?.json().catch(() => null);
  return body?.success === true;
};
