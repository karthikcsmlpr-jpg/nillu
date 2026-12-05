import type { UrlSafetyNotice } from "@/types/scam";

const TRUSTED_OFFICIAL_DOMAINS = [
  "cybercrime.gov.in",
  "rbi.org.in",
  "sbi.co.in",
  "onlinesbi.sbi",
  "hdfcbank.com",
  "icicibank.com",
  "axisbank.com",
  "kotak.com",
  "uidai.gov.in",
  "incometax.gov.in",
  "epfindia.gov.in",
  "npci.org.in",
  "fedex.com",
  "dhl.com",
  "bluedart.com",
  "indiapost.gov.in",
  "amazon.in",
  "amazon.com",
  "flipkart.com",
];

const SHORTENER_HOSTS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "rb.gy",
  "cutt.ly",
  "is.gd",
  "tiny.cc",
  "ow.ly",
  "shorturl.at",
  "rebrand.ly",
  "short.link",
]);

const HIGH_RISK_TLDS = new Set([
  "top",
  "xyz",
  "click",
  "tk",
  "ml",
  "ga",
  "cf",
  "vip",
  "icu",
  "buzz",
  "loan",
  "work",
  "cam",
  "gq",
]);

const BRAND_SPOOF_TOKENS = [
  "sbi",
  "hdfc",
  "icici",
  "axis",
  "kotak",
  "pnb",
  "canara",
  "paytm",
  "phonepe",
  "gpay",
  "bhim",
  "npci",
  "upi",
  "rbi",
  "cbi",
  "trai",
  "uidai",
  "aadhaar",
  "kyc",
  "epfo",
  "incometax",
  "fedex",
  "dhl",
  "bluedart",
  "indiapost",
  "customs",
  "amazon",
  "flipkart",
];

const ACTION_PATH_TOKENS = [
  "kyc",
  "verify",
  "verification",
  "update",
  "suspend",
  "refund",
  "parcel",
  "customs",
  "claim",
  "login",
  "reward",
  "unlock",
];

const URL_EXTRACT_REGEX =
  /(?:https?:\/\/[^\s<>"{}|\\^`[\]]+|\b(?:[a-z0-9-]+\.)+(?:com|in|org|net|co|io|top|xyz|click|tk|ml|ga|cf|vip|icu|buzz|loan|work|shop|link|ly|gy|gd|cc)(?:\/[^\s<>"{}|\\^`[\]]*)?)/gi;

function isTrustedDomain(hostname: string): boolean {
  return TRUSTED_OFFICIAL_DOMAINS.some(
    (trusted) => hostname === trusted || hostname.endsWith(`.${trusted}`)
  );
}

function isIpv4Address(hostname: string): boolean {
  return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname);
}

function trimTrailingPunctuation(raw: string): string {
  return raw.replace(/[.,;!?)'"]+$/, "");
}

function isEmailPart(text: string, matchIndex: number): boolean {
  if (matchIndex <= 0) {
    return false;
  }
  return text[matchIndex - 1] === "@";
}

/**
 * Inspects URLs purely locally via string and URL parsing.
 * Never fetches, resolves, or connects to any external host (SSRF-safe).
 */
export function inspectUrlsLocally(text: string): UrlSafetyNotice[] {
  const notices: UrlSafetyNotice[] = [];
  const seen = new Set<string>();

  for (const match of text.matchAll(URL_EXTRACT_REGEX)) {
    const rawCandidate = trimTrailingPunctuation(match[0]);
    const matchIndex = match.index ?? 0;

    if (!rawCandidate || isEmailPart(text, matchIndex)) {
      continue;
    }

    const dedupeKey = rawCandidate.toLowerCase();
    if (seen.has(dedupeKey)) {
      continue;
    }
    seen.add(dedupeKey);

    const hasExplicitScheme = /^https?:\/\//i.test(rawCandidate);
    const normalizedForParse = hasExplicitScheme
      ? rawCandidate
      : `https://${rawCandidate}`;

    let parsed: URL;
    try {
      parsed = new URL(normalizedForParse);
    } catch {
      continue;
    }

    const hostname = parsed.hostname.toLowerCase();
    const pathname = parsed.pathname.toLowerCase();
    const fullLower = rawCandidate.toLowerCase();
    const tld = hostname.split(".").pop() ?? "";
    const trusted = isTrustedDomain(hostname);

    if (pathname.endsWith(".apk") || fullLower.includes(".apk?")) {
      notices.push({
        url: rawCandidate,
        severity: "high",
        reason:
          "Links directly to an Android .apk installer, which scammers use to install spyware or remote-control apps outside official app stores.",
      });
      continue;
    }

    if (rawCandidate.includes("@") || hostname.startsWith("xn--")) {
      notices.push({
        url: rawCandidate,
        severity: "high",
        reason:
          "Uses deceptive address formatting (@ symbol or punycode) that can disguise the real website destination.",
      });
      continue;
    }

    if (isIpv4Address(hostname)) {
      notices.push({
        url: rawCandidate,
        severity: "high",
        reason:
          "Points to a raw numeric IP address instead of an official organization domain.",
      });
      continue;
    }

    if (SHORTENER_HOSTS.has(hostname)) {
      notices.push({
        url: rawCandidate,
        severity: "medium",
        reason:
          "Uses a shortened link that hides the real destination website before you click.",
      });
      continue;
    }

    if (!trusted) {
      const hasBrandToken = BRAND_SPOOF_TOKENS.some((token) =>
        hostname.includes(token)
      );
      const hasActionToken = ACTION_PATH_TOKENS.some(
        (token) => hostname.includes(token) || pathname.includes(token)
      );
      const hasSuspiciousTld = HIGH_RISK_TLDS.has(tld);
      const isPlainHttp = /^http:\/\//i.test(rawCandidate);

      if (hasBrandToken && (hasActionToken || hasSuspiciousTld || isPlainHttp)) {
        notices.push({
          url: rawCandidate,
          severity: "high",
          reason:
            "Impersonates a bank, courier, or government service on an unofficial domain.",
        });
        continue;
      }

      if (hasSuspiciousTld) {
        notices.push({
          url: rawCandidate,
          severity: "high",
          reason: `Uses an unverified .${tld} domain commonly abused in phishing messages.`,
        });
        continue;
      }

      if (isPlainHttp && hasActionToken) {
        notices.push({
          url: rawCandidate,
          severity: "medium",
          reason:
            "Uses an unencrypted http:// link asking for account verification or action.",
        });
        continue;
      }

      if (hasBrandToken) {
        notices.push({
          url: rawCandidate,
          severity: "medium",
          reason:
            "Contains a well-known institution name on a domain that could not be verified as official.",
        });
      }
    }
  }

  return notices;
}
