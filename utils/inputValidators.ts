// List of common allowed Top-Level Domains (TLDs)
const VALID_TLDS = new Set([
  "com",
  "org",
  "net",
  "edu",
  "gov",
  "mil",
  "int",
  "info",
  "biz",
  "io",
  "co",
  "in",
  "us",
  "uk",
  "ca",
  "au",
  "de",
  "fr",
  "tech",
  "dev",
  "me",
  "app",
  "site",
  "online",
  "store",
  "xyz",
  "ai",
  "llc",
  "inc",
  "law",
  "legal",
  "agency",
  "asia",
  "eu",
  "nl",
  "es",
  "it",
  "ch",
  "se",
  "no",
  "fi",
  "jp",
  "cn",
  "kr",
  "sg",
  "nz",
  "mx",
  "br",
  "ar",
  "za",
  "ru",
  "cc",
  "tv",
  "club",
  "space",
  "design",
  "digital",
  "global",
  "group",
  "world",
  "center",
  "expert",
  "solutions",
  "services",
  "management",
  "pro",
  "co.in",
  "co.uk",
  "org.uk",
  "com.au",
  "net.au",
  "ac.uk",
]);

/**
 * Sanitizes name input to allow only letters and spaces,
 * stripping digits and special characters and collapsing extra spaces.
 */
export const sanitizeNameInput = (value: string): string => {
  if (!value) return value;
  return value
    .replace(/[^\p{L}\s]/gu, "")
    .replace(/^\s+/, "")
    .replace(/\s{2,}/g, " ");
};

/**
 * Validates that a name contains only letters and spaces (non-empty after trim).
 */
export const isValidName = (name: string | null | undefined): boolean => {
  if (!name || typeof name !== "string") return false;
  const trimmed = name.trim();
  if (!trimmed) return false;
  return /^[\p{L}]+(?:\s[\p{L}]+)*$/u.test(trimmed);
};

/**
 * Validates whether an email has a standard structure and a valid TLD.
 * Rejects special characters outside alphanumeric, dot, underscore, and hyphen,
 * as well as invalid extensions like .commss, .orgsss, .coom, etc.
 */
export const isValidEmail = (email: string | null | undefined): boolean => {
  if (!email || typeof email !== "string") return false;

  const trimmed = email.trim();
  if (!trimmed || trimmed.includes("..")) return false;

  // Standard format check: <local>@<domain>.<tld> without special characters
  const emailRegex =
    /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.([a-zA-Z]{2,10})$/;
  if (!emailRegex.test(trimmed)) return false;

  const lastDotIndex = trimmed.lastIndexOf(".");
  if (lastDotIndex === -1) return false;

  const tld = trimmed.substring(lastDotIndex + 1).toLowerCase();

  // Reject obvious repeated typos like commss, orgsss, coom, conm
  if (/(commss|orgsss|coom|conm|gmaill|outlooook|yahooss)/i.test(tld)) {
    return false;
  }

  // Reject repeated letters at the end of TLD like sss, mss, fff
  if (/(.)\1{2,}/.test(tld)) return false;
  if (tld.endsWith("mss") || tld.endsWith("sss") || tld.endsWith("mmm"))
    return false;

  // Check against known TLDs
  if (VALID_TLDS.has(tld)) return true;

  // Allow standard generic TLDs between 2 and 6 letters if they don't have invalid repeated characters
  return /^[a-z]{2,6}$/.test(tld);
};

/**
 * Prevents invalid TLD typing like .commss or .orgsss by cleaning up extra repeated characters after known TLDs.
 */
export const sanitizeEmailInput = (value: string): string => {
  if (!value) return value;

  let sanitized = value.replace(/[^a-zA-Z0-9._@-]/g, "");

  const atIndex = sanitized.indexOf("@");
  if (atIndex !== -1) {
    const localPart = sanitized.slice(0, atIndex).replace(/\.{2,}/g, ".");
    const domainPart = sanitized
      .slice(atIndex + 1)
      .replace(/@/g, "")
      .replace(/_/g, "")
      .replace(/\.{2,}/g, ".");
    sanitized = `${localPart}@${domainPart}`;
  } else {
    sanitized = sanitized.replace(/\.{2,}/g, ".");
  }

  // If user typed .commss or .coms after .com, strip the extra typo characters
  sanitized = sanitized.replace(/\.com([a-z]+)$/i, (match, extra) => {
    if (/^m+s*$/i.test(extra) || /^s+$/i.test(extra) || /^m+$/i.test(extra)) {
      return ".com";
    }
    return match;
  });

  sanitized = sanitized.replace(/\.org([a-z]+)$/i, (match, extra) => {
    if (/^s+$/i.test(extra) || /^g+$/i.test(extra)) {
      return ".org";
    }
    return match;
  });

  sanitized = sanitized.replace(/\.net([a-z]+)$/i, (match, extra) => {
    if (/^t+$/i.test(extra) || /^s+$/i.test(extra)) {
      return ".net";
    }
    return match;
  });

  return sanitized;
};
