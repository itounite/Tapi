import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";

const EPHEMERAL_SIGNING_SECRET = crypto.randomBytes(32).toString("hex");

function getSigningSecret(): string {
  const configured = process.env.SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : EPHEMERAL_SIGNING_SECRET;
}

export const STRICT_X_ROBOTS_TAG =
  "noindex, nofollow, noarchive, nosnippet, noimageindex, nocache, notranslate, noai, noimageai, max-snippet:0, max-image-preview:none, max-video-preview:0";

const BOT_USER_AGENT_PATTERN = new RegExp(
  [
    // Search engine crawlers
    "googlebot",
    "adsbot-google",
    "mediapartners-google",
    "apis-google",
    "duplexweb-google",
    "feedfetcher-google",
    "google-inspectiontool",
    "google-safety",
    "googleother",
    "storebot-google",
    "bingbot",
    "msnbot",
    "adidxbot",
    "bingpreview",
    "slurp",
    "duckduckbot",
    "baiduspider",
    "yandex(?:bot|images|video|media|mobilebot)?",
    "sogou",
    "exabot",
    "seznambot",
    "qwantify",
    "mojeekbot",
    "petalbot",
    "applebot",
    "naver",
    "yeti",
    "daum",

    // AI crawlers & scrapers
    "gptbot",
    "chatgpt-user",
    "oai-searchbot",
    "claudebot",
    "claude-web",
    "claude-user",
    "anthropic-ai",
    "google-extended",
    "perplexitybot",
    "perplexity-user",
    "ccbot",
    "bytespider",
    "bytedance",
    "amazonbot",
    "cohere-ai",
    "cohere-training-data-crawler",
    "diffbot",
    "omgili",
    "omgilibot",
    "youbot",
    "imagesiftbot",
    "ai2bot",
    "timpibot",
    "velenpublicwebcrawler",
    "webzio-extended",
    "img2dataset",
    "pangubot",
    "kagibot",
    "meta-externalagent",
    "meta-externalfetcher",

    // Social & messaging link-preview bots
    "facebookexternalhit",
    "facebot",
    "twitterbot",
    "linkedinbot",
    "slackbot",
    "slack-imgproxy",
    "discordbot",
    "whatsapp",
    "telegrambot",
    "skypeuripreview",
    "pinterestbot",
    "pinterest/",
    "snapchat",
    "redditbot",
    "embedly",
    "iframely",
    "quora link preview",
    "vkshare",
    "line-poker",
    "kakaotalk-scrap",
    "viber",
    "mattermost",
    "zulip",

    // Web archivers & SEO intelligence crawlers
    "ia_archiver",
    "archive\\.org_bot",
    "wayback",
    "semrushbot",
    "ahrefsbot",
    "ahrefssiteaudit",
    "mj12bot",
    "dotbot",
    "rogerbot",
    "blexbot",
    "dataforseobot",
    "barkrowler",
    "megaindex",
    "seokicks",
    "serpstatbot",
    "screaming frog",
    "turnitin",
    "linkdexbot",

    // Headless browsers & automation frameworks
    "headlesschrome",
    "headless",
    "phantomjs",
    "puppeteer",
    "playwright",
    "selenium",
    "webdriver",
    "chromeless",
    "nightmare",
    "jsdom",
    "casperjs",
    "htmlunit",
    "cypress",

    // CLI tools, scrapers & HTTP client libraries
    "curl/",
    "wget/",
    "httpie/",
    "python-requests",
    "python-urllib",
    "urllib",
    "aiohttp",
    "httpx",
    "pycurl",
    "go-http-client",
    "java/",
    "okhttp",
    "apache-httpclient",
    "axios/",
    "node-fetch",
    "undici",
    "superagent",
    "libwww-perl",
    "lwp-",
    "guzzlehttp",
    "faraday",
    "rest-client",
    "scrapy",
    "httrack",
    "nutch",
    "postmanruntime",
    "insomnia",

    // Security scanners & synthetic monitors
    "nikto",
    "sqlmap",
    "nmap",
    "masscan",
    "zgrab",
    "censys",
    "shodan",
    "wpscan",
    "gobuster",
    "dirbuster",
    "nuclei",
    "uptimerobot",
    "pingdom",
    "statuscake",
    "gtmetrix",
    "chrome-lighthouse",
    "lighthouse",
    "ptst/",
    "site24x7",
    "newrelicpinger",

    // Generic bot/crawler/spider identifiers
    "\\bbot\\b",
    "\\bcrawler\\b",
    "\\bspider\\b",
    "\\bscraper\\b",
    "crawler4j",
    "heritrix",
  ].join("|"),
  "i"
);

const DISCOVERY_TRAP_PATHS = new Set([
  "/sitemap.xml",
  "/sitemap_index.xml",
  "/sitemap-index.xml",
  "/sitemap.txt",
  "/rss.xml",
  "/feed",
  "/feed.xml",
  "/atom.xml",
  "/ads.txt",
  "/app-ads.txt",
  "/sellers.json",
  "/humans.txt",
]);

const ACCESS_COOKIE_NAME = "tl_access";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 240;

const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ipHits.size > 2000) {
    for (const [key, entry] of ipHits.entries()) {
      if (entry.resetAt <= now) {
        ipHits.delete(key);
      }
    }
  }

  const current = ipHits.get(ip);
  if (!current || current.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  current.count += 1;
  return current.count <= RATE_LIMIT_MAX_REQUESTS;
}

function sha256TimingSafeEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a, "utf8").digest();
  const digestB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function signTokenPayload(expiresAtMs: number): string {
  const payload = String(expiresAtMs);
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verifySignedToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, providedSig] = parts;
  const expiresAtMs = Number(payload);
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= Date.now()) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");

  return sha256TimingSafeEqual(providedSig, expectedSig);
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;

  for (const part of cookieHeader.split(";")) {
    const eqIndex = part.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = part.slice(0, eqIndex).trim();
    const value = part.slice(eqIndex + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(value);
      } catch {
        cookies[key] = value;
      }
    }
  }
  return cookies;
}

function isHttpsRequest(req: Request): boolean {
  if (req.secure) return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (typeof forwardedProto === "string") {
    return forwardedProto.split(",")[0].trim().toLowerCase() === "https";
  }
  return false;
}

function isStaticOrViteInternalPath(reqPath: string): boolean {
  if (
    reqPath.startsWith("/@") ||
    reqPath.startsWith("/node_modules/") ||
    reqPath.startsWith("/src/") ||
    reqPath.startsWith("/assets/") ||
    reqPath.startsWith("/images/")
  ) {
    return true;
  }
  return /\.[a-z0-9]{1,8}$/i.test(reqPath);
}

export function applyStrictNoIndexHeaders(res: Response) {
  res.setHeader("X-Robots-Tag", STRICT_X_ROBOTS_TAG);
  res.setHeader("TDM-Reservation", "1");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  res.setHeader("Cache-Control", "private, no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
}

function sendBlockedResponse(res: Response, status: number, message: string, asHtml = false) {
  applyStrictNoIndexHeaders(res);
  if (asHtml) {
    res
      .status(status)
      .type("text/html; charset=utf-8")
      .send(
        `<!doctype html><html lang="en"><head><meta charset="utf-8" /><meta name="robots" content="noindex, nofollow, noarchive, nosnippet" /><title>Private</title></head><body style="font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#0f172a;color:#e2e8f0;"><p>${message}</p></body></html>`
      );
    return;
  }
  res.status(status).type("text/plain").send(message);
}

export function createBotAndIndexingProtection() {
  return (req: Request, res: Response, next: NextFunction) => {
    // 1. Always enforce no-index, no-archive, no-cache, and no-referrer headers on every response
    applyStrictNoIndexHeaders(res);

    const reqPath = req.path;

    // 2. Always allow robots.txt so compliant crawlers receive Disallow: /
    if (reqPath === "/robots.txt") {
      return next();
    }

    // 3. Always allow Render's dedicated health check endpoint
    if (reqPath === "/api/health") {
      return next();
    }

    const ua = (req.get("user-agent") || "").trim();

    // 4. Support Render's default '/' platform health check without exposing any page HTML
    if ((reqPath === "/" || reqPath === "") && /^Render\/\d/i.test(ua)) {
      return res.status(200).type("text/plain").send("OK");
    }

    // 5. Never serve SPA HTML for sitemaps or discovery feeds
    if (
      DISCOVERY_TRAP_PATHS.has(reqPath.toLowerCase()) ||
      /^\/sitemap[^/]*\.(xml|txt)$/i.test(reqPath)
    ) {
      return sendBlockedResponse(res, 404, "Not found.");
    }

    // 6. Enforce per-IP rate limiting against scrapers
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkRateLimit(clientIp)) {
      return sendBlockedResponse(res, 429, "Too many requests.");
    }

    // 7. Reject missing, non-browser, or known bot/crawler/scraper/headless User-Agents
    if (!ua || ua.length < 12 || BOT_USER_AGENT_PATTERN.test(ua)) {
      return sendBlockedResponse(res, 403, "Access denied.");
    }

    const looksLikeBrowserUA = /^(Mozilla\/5\.0|Opera\/)/i.test(ua);
    if (!looksLikeBrowserUA) {
      return sendBlockedResponse(res, 403, "Access denied.");
    }

    // 8. For top-level page routes, require standard browser navigation headers (Accept: text/html & Accept-Language)
    const isApi = reqPath.startsWith("/api/");
    const isAsset = isStaticOrViteInternalPath(reqPath);
    if (req.method === "GET" && !isApi && !isAsset) {
      const accept = req.get("accept") || "";
      const acceptLanguage = req.get("accept-language") || "";
      if (!accept.toLowerCase().includes("text/html") || !acceptLanguage.trim()) {
        return sendBlockedResponse(res, 403, "Access denied.");
      }
    }

    // 9. Optional private invite-link enforcement when PRIVATE_ACCESS_KEY is configured in Render env vars
    const privateAccessKey = (process.env.PRIVATE_ACCESS_KEY || "").trim();
    if (privateAccessKey) {
      const cookies = parseCookies(req.headers.cookie);
      const hasValidCookie = verifySignedToken(cookies[ACCESS_COOKIE_NAME]);

      if (!hasValidCookie) {
        const queryAccess =
          typeof req.query.access === "string"
            ? req.query.access
            : typeof req.query.key === "string"
            ? req.query.key
            : "";

        if (queryAccess && sha256TimingSafeEqual(queryAccess, privateAccessKey)) {
          const signedToken = signTokenPayload(Date.now() + COOKIE_MAX_AGE_SECONDS * 1000);
          const secureFlag = isHttpsRequest(req)
            ? "; Secure; SameSite=None; Partitioned"
            : "; SameSite=Lax";
          res.setHeader(
            "Set-Cookie",
            `${ACCESS_COOKIE_NAME}=${encodeURIComponent(signedToken)}; HttpOnly; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}${secureFlag}`
          );

          // Strip the secret from the URL bar with a clean same-origin redirect on GET document requests
          if (req.method === "GET" && !isApi && !isAsset) {
            const safePath = req.path.replace(/^\/+/, "/") || "/";
            const params = new URLSearchParams();
            for (const [k, v] of Object.entries(req.query)) {
              if (k !== "access" && k !== "key" && typeof v === "string") {
                params.set(k, v);
              }
            }
            const queryString = params.toString();
            const cleanTarget = queryString ? `${safePath}?${queryString}` : safePath;
            return res.redirect(302, cleanTarget);
          }
          return next();
        }

        return sendBlockedResponse(
          res,
          403,
          "Private site. Only people with the invite link can view this page.",
          !isApi && !isAsset
        );
      }
    }

    return next();
  };
}
