import { COMPANY, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const YEAR = 364 * 24 * 60 * 60 * 1000;

export const GET = () =>
  new Response(
    [
      `Contact: mailto:${COMPANY.email}`,
      `Expires: ${new Date(Date.now() + YEAR).toISOString()}`,
      "Preferred-Languages: tr, en",
      `Canonical: ${SITE_URL}/.well-known/security.txt`,
      "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
