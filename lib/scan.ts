import { resolve4, resolve6 } from "node:dns/promises";

export type Kind = "necessary" | "functional" | "analytics" | "ads" | "unknown";
export type State = "loads" | "waits" | "signals" | "unclear";
export type ScanResult = {
  host: string;
  cookies: { name: string; provider: string; kind: Kind; days: number | null; script?: boolean }[];
  services: { name: string; kind: Kind; state: State; writes: string }[];
  manager: "none" | "read" | "unread";
  consent: boolean;
};
export type ScanError = "site" | "notfound" | "refused" | "unreachable";

const TIMEOUT = 10_000;
const MAX_SIZE = 2_000_000;
const MAX_HOPS = 5;
const MAX_COOKIES = 40;
const MAX_CONTAINERS = 3;
const DAY = 86_400_000;

const COOKIES: [RegExp, Kind, string][] = [
  [/^_ga(_.+)?$|^_gid$|^_gat(_.+)?$|^_gac_.+$|^__utm[a-z]$/, "analytics", "Google Analytics"],
  [/^_hj.+/, "analytics", "Hotjar"],
  [/^_clck$|^_clsk$|^CLID$/, "analytics", "Microsoft Clarity"],
  [/^_pk_.+/, "analytics", "Matomo"],
  [/^_ym_.+/, "analytics", "Yandex Metrica"],
  [/^_fbp$|^_fbc$/, "ads", "Meta"],
  [/^_gcl_.+$|^IDE$|^test_cookie$|^__gads$|^__gpi$/, "ads", "Google Ads"],
  [/^_ttp$|^_tt_.+$/, "ads", "TikTok"],
  [/^MUID$|^_uetsid$|^_uetvid$/, "ads", "Microsoft Advertising"],
  [/^li_.+$|^lidc$|^bcookie$|^bscookie$/, "ads", "LinkedIn"],
  [/^_pin_unauth$|^_pinterest_.+$/, "ads", "Pinterest"],
  [/^personalization_id$|^guest_id.*$/, "ads", "X"],
  [/^YSC$|^VISITOR_INFO1_LIVE$/, "functional", "YouTube"],
  [/^PHPSESSID$|^JSESSIONID$|^ASP\.NET_SessionId$|^connect\.sid$|^csrf.*$|^XSRF-TOKEN$/i, "necessary", ""],
  [/^__cf_bm$|^cf_clearance$|^__cfruid$|^_cfuvid$/, "necessary", "Cloudflare"],
];

const SERVICES: [RegExp, Kind, string, string][] = [
  [/googletagmanager\.com\/gtag\/js\?id=(G|UA)-|google-analytics\.com\/(analytics|ga)\.js|['"](G-[A-Z0-9]{6,12}|UA-\d{4,10}-\d{1,3})['"]|"__(ua|gaawe|gaawc)"/, "analytics", "Google Analytics", "_ga, _ga_…"],
  [/googletagmanager\.com\/gtag\/js\?id=AW-|['"]AW-\d{6,12}|googleadservices\.com|googlesyndication\.com|doubleclick\.net|"__(awct|awcc|awud|sp|gclidw)"/, "ads", "Google Ads", "_gcl_au"],
  [/connect\.facebook\.net\/[\w/]{0,20}fbevents|fbq\(\s{0,4}['"]init/, "ads", "Meta Pixel", "_fbp"],
  [/analytics\.tiktok\.com/, "ads", "TikTok Pixel", "_ttp"],
  [/(static|script)\.hotjar\.com|"__hjtc"/, "analytics", "Hotjar", "_hjSessionUser_…"],
  [/clarity\.ms\/tag/, "analytics", "Microsoft Clarity", "_clck, _clsk"],
  [/(matomo|piwik)\.(js|php)/, "analytics", "Matomo", "_pk_id…"],
  [/mc\.yandex\.(ru|com)|metrika\/tag\.js/, "analytics", "Yandex Metrica", "_ym_uid"],
  [/snap\.licdn\.com|"__bzi"/, "ads", "LinkedIn Insight", "li_sugr, bcookie"],
  [/s\.pinimg\.com\/ct|"__pntr"/, "ads", "Pinterest", "_pin_unauth"],
  [/static\.ads-twitter\.com|"__twitter_website_tag"/, "ads", "X Pixel", "guest_id"],
  [/bat\.bing\.com|"__baut"/, "ads", "Microsoft Advertising", "_uetsid, _uetvid"],
  [/(static|dynamic)\.criteo\.(com|net)/, "ads", "Criteo", "cto_bundle"],
  [/youtube\.com\/embed\//, "functional", "YouTube", "YSC, VISITOR_INFO1_LIVE"],
];

const MANAGER = /googletagmanager\.com\/(gtm\.js|ns\.html)|['"]GTM-[A-Z0-9]{4,10}['"]/;
const CONTAINER = /\bGTM-[A-Z0-9]{4,10}\b/g;
const SIGNALS = /['"]consent['"]\s{0,4},\s{0,4}['"]default['"]|setDefaultConsentState/;
const WRITES = /document\.cookie\s{0,4}=\s{0,4}["'`]([A-Za-z_][\w.-]{1,60})=/g;
const CONSENT = /ucookie|cookiebot|cookielaw\.org|otSDKStub|onetrust|cookieyes|efilli|cerezgo|usercentrics|didomi|iubenda|complianz|cookie-script|axeptio|cookieconsent|klaro|tarteaucitron|cookiehub|termly|osano|privacy-mgmt/i;

const privateV4 = (ip: string) => {
  const [a, b, c] = ip.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224
    || (a === 100 && b >= 64 && b <= 127)
    || (a === 169 && b === 254)
    || (a === 172 && b >= 16 && b <= 31)
    || (a === 192 && (b === 168 || (b === 0 && c === 0)))
    || (a === 198 && (b === 18 || b === 19));
};

const publicV6 = (ip: string) => /^[23][0-9a-f]{3}:/i.test(ip) && !/^2002:|^2001:0?:/i.test(ip);

export const parseSite = (value: string): URL | null => {
  const text = value.trim();
  const address = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  const host = url.hostname;
  if (!/^https?:$/.test(url.protocol) || url.port || url.username || url.password || host.length > 200) return null;
  if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(host)) return null;
  if (/\.(local|localhost|internal|intranet|lan|home|corp|test|example|invalid|arpa|onion)$/.test(host)) return null;
  return url;
};

const safe = async (host: string) => {
  const [four, six] = await Promise.all([resolve4(host).catch(() => []), resolve6(host).catch(() => [])]);
  return four.length + six.length > 0 && !four.some(privateV4) && six.every(publicV6);
};

const read = async (response: Response, limit = MAX_SIZE) => {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  while (size < limit) {
    const { done, value } = await reader.read();
    if (done) return text;
    size += value.length;
    text += decoder.decode(value, { stream: true });
  }
  await reader.cancel().catch(() => undefined);
  return text;
};

const cookieOf = (line: string) => {
  const [pair, ...rest] = line.split(";");
  const name = pair.split("=")[0].trim().slice(0, 80);
  const found = COOKIES.find(([match]) => match.test(name));
  const part = (key: string) => rest.map((item) => item.trim()).find((item) => item.toLowerCase().startsWith(`${key}=`))?.slice(key.length + 1);
  const age = part("max-age");
  const expires = part("expires");
  const span = age !== undefined ? Number(age) * 1000 : expires ? Date.parse(expires) - Date.now() : NaN;
  const kind: Kind = found?.[1] ?? "unknown";
  return { name, provider: found?.[2] ?? "", kind, days: Number.isFinite(span) ? Math.round(span / DAY) : null, expired: span <= 0 };
};

const withoutComments = (html: string) => {
  let text = "";
  let from = 0;
  for (let start = html.indexOf("<!--"); start >= 0; start = html.indexOf("<!--", from)) {
    text += html.slice(from, start);
    const end = html.indexOf("-->", start + 4);
    if (end < 0) return text;
    from = end + 3;
  }
  return text + html.slice(from);
};

const blocks = (html: string) => {
  const list: { text: string; waits: boolean }[] = [];
  const open = /<(script|iframe)\b/gi;
  const close = /<\/script/gi;
  for (let match = open.exec(html); match; match = open.exec(html)) {
    const end = html.indexOf(">", open.lastIndex);
    if (end < 0) break;
    const tag = html.slice(match.index, end + 1);
    open.lastIndex = end + 1;
    if (match[1].toLowerCase() === "iframe") {
      list.push({ text: tag, waits: !/\ssrc\s{0,4}=/i.test(tag) });
      continue;
    }
    close.lastIndex = end + 1;
    const stop = close.exec(html)?.index ?? html.length;
    open.lastIndex = stop;
    const type = /\stype\s{0,4}=\s{0,4}["']?([^"'\s>]{1,60})/i.exec(tag)?.[1].toLowerCase() ?? "";
    if (/json|template|importmap|speculationrules/.test(type)) continue;
    list.push({ text: tag + html.slice(end + 1, stop), waits: type === "text/plain" });
  }
  return list;
};

const written = (text: string) => [...text.matchAll(WRITES)].map(([, name]) => name);

export const containerData = (source: string) => {
  const start = source.indexOf("var data");
  if (start < 0) return "";
  const end = source.indexOf("\n};", start);
  return source.slice(start, end < 0 ? undefined : end)
    .replaceAll("\\\\", "\\")
    .replace(/\\x([0-9a-f]{2})/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\\(["'/])/g, "$1");
};

export const inspect = (html: string, containers: string[] = []) => {
  const list = blocks(withoutComments(html));
  const active = list.filter((block) => !block.waits);
  const all = [...active.map((block) => block.text), ...containers];
  const signals = all.some((text) => SIGNALS.test(text));
  const consent = [...list.map((block) => block.text), ...containers].some((text) => CONSENT.test(text));
  const services = SERVICES.flatMap(([match, kind, name, writes]) => {
    const found = list.filter((block) => match.test(block.text));
    const inside = containers.some((text) => match.test(text));
    if (!found.length && !inside) return [];
    const loads = found.some((block) => !block.waits);
    const state: State = !loads && !inside ? "waits"
      : signals && name.startsWith("Google") ? "signals"
      : !loads && (consent || signals) ? "unclear"
      : "loads";
    return [{ name, kind, state, writes }];
  });
  const names = [...new Set(all.flatMap(written))];
  const ids = active.some((block) => MANAGER.test(block.text)) ? [...new Set(active.flatMap((block) => block.text.match(CONTAINER) ?? []))] : [];
  return { services, consent, names, ids };
};

const container = async (id: string, signal: AbortSignal) => {
  const response = await fetch(`https://www.googletagmanager.com/gtm.js?id=${id}`, { signal }).catch(() => null);
  if (!response?.ok) return "";
  return containerData(await read(response).catch(() => ""));
};

export const scanSite = async (start: URL): Promise<ScanResult | ScanError> => {
  const signal = AbortSignal.timeout(TIMEOUT);
  const cookies = new Map<string, ScanResult["cookies"][number]>();
  let url = new URL("/", start);
  for (let hop = 0; hop < MAX_HOPS; hop++) {
    if (!(await safe(url.hostname))) return "notfound";
    const response = await fetch(url, {
      redirect: "manual",
      signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; UCookieScan/1.0)", Accept: "text/html", "Accept-Language": "tr,en;q=0.8" },
    }).catch(() => null);
    if (!response) return "unreachable";
    for (const line of response.headers.getSetCookie()) {
      const { expired, ...cookie } = cookieOf(line);
      if (cookie.name && !expired && cookies.size < MAX_COOKIES) cookies.set(cookie.name, cookie);
    }
    const target = response.status >= 300 && response.status < 400 ? response.headers.get("location") : null;
    const html = !target && response.ok && /html/i.test(response.headers.get("content-type") ?? "");
    if (!html) await response.body?.cancel().catch(() => undefined);
    if (target) {
      const next = URL.canParse(target, url) ? parseSite(new URL(target, url).href) : null;
      if (!next) return "unreachable";
      url = next;
      continue;
    }
    if (!response.ok) return "refused";
    if (!html) return "unreachable";
    const page = await read(response).catch(() => null);
    if (page === null) return "unreachable";
    const { ids } = inspect(page);
    const containers = (await Promise.all(ids.slice(0, MAX_CONTAINERS).map((id) => container(id, signal)))).filter(Boolean);
    const { services, consent, names } = inspect(page, containers);
    for (const name of names) {
      if (cookies.has(name) || cookies.size >= MAX_COOKIES) continue;
      const { expired, ...cookie } = cookieOf(name);
      cookies.set(name, { ...cookie, script: true });
    }
    const manager = !ids.length ? "none" : containers.length === ids.length ? "read" : "unread";
    return { host: url.hostname, cookies: [...cookies.values()], services, consent, manager };
  }
  return "unreachable";
};
