export type AnalyticsConsentStatus = "granted" | "denied" | "unset";

export interface AnalyticsEnvConfig {
  measurementId: string;
  enabled: boolean;
  requireConsent: boolean;
}

export interface AnalyticsRuntimeState {
  initialized: boolean;
  measurementId: string;
  lastTrackedPath: string | null;
  lastTrackedLocation: string | null;
}

/**
 * Typed catalog of approved business events for future instrumentation phases.
 * Event payloads are intentionally constrained to non-PII attributes.
 */
export interface AnalyticsEventParamsMap {
  generate_lead: {
    lead_source?: string;
    inquiry_type?: string;
    form_id?: string;
  };
  consultation_cta_click: {
    cta_location?: string;
    cta_label?: string;
  };
  product_demo_request: {
    product_area?: string;
    source_page?: string;
  };
  ai_assessment_start: {
    assessment_id?: string;
    source_page?: string;
  };
  ai_assessment_complete: {
    assessment_id?: string;
    completion_status?: "completed" | "partial";
  };
  case_study_view: {
    case_study_slug: string;
    industry_category?: string;
  };
}

export type AnalyticsEventName = keyof AnalyticsEventParamsMap;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __stralynnAnalyticsState?: AnalyticsRuntimeState;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export const APPROVED_PRODUCTION_HOSTNAMES = new Set(["stralynn.com", "www.stralynn.com"]);
export const VALID_GA4_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;
export const CONSENT_STORAGE_KEY = "stralynn_analytics_consent";
export const CONSENT_CHANGE_EVENT = "stralynn:analytics-consent";
export const COOKIE_PREFERENCES_OPEN_EVENT = "stralynn:open-cookie-preferences";
export const GA_SCRIPT_ID = "stralynn-ga4-script";

const ALLOWED_UTM_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
]);

const EMAIL_PATTERN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const PHONE_DIGIT_RUN_PATTERN = /(?:\+?\d[\s().-]*){7,}/;
const SAFE_UTM_VALUE_PATTERN = /^[a-z0-9][a-z0-9._\- ]{0,63}$/i;
const TOKEN_LIKE_PATTERN = /^(?:[a-f0-9]{24,}|[a-z0-9_-]{32,}|eyj[a-z0-9._-]{10,})$/i;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_TITLE_LENGTH = 120;

const BLOCKED_EVENT_PARAM_KEYS = new Set([
  "email",
  "e_mail",
  "phone",
  "telephone",
  "mobile",
  "name",
  "first_name",
  "last_name",
  "full_name",
  "message",
  "resume",
  "token",
  "auth",
  "authorization",
  "password",
  "secret",
  "key",
]);

function readEnvString(
  key: "VITE_GA_MEASUREMENT_ID" | "VITE_ANALYTICS_ENABLED" | "VITE_ANALYTICS_REQUIRE_CONSENT",
): string {
  const env = import.meta.env as Record<string, string | boolean | undefined>;
  const raw = env?.[key];
  return typeof raw === "string" ? raw.trim() : "";
}

export function getAnalyticsConfig(): AnalyticsEnvConfig {
  const measurementId = readEnvString("VITE_GA_MEASUREMENT_ID").toUpperCase();
  const enabledFlag = readEnvString("VITE_ANALYTICS_ENABLED").toLowerCase();
  const requireConsentFlag = readEnvString("VITE_ANALYTICS_REQUIRE_CONSENT").toLowerCase();

  return {
    measurementId,
    enabled: enabledFlag === "true",
    // Default to true so analytics stay gated until explicit affirmative visitor consent.
    requireConsent: requireConsentFlag !== "false",
  };
}

export function isValidGa4MeasurementId(measurementId: string): boolean {
  return VALID_GA4_MEASUREMENT_ID_PATTERN.test(measurementId.trim());
}

export function isApprovedProductionHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase().replace(/\.$/, "");
  return APPROVED_PRODUCTION_HOSTNAMES.has(normalized);
}

export function isAdministrativePath(pathname: string): boolean {
  const normalized = pathname.trim().toLowerCase();
  return normalized === "/admin" || normalized.startsWith("/admin/");
}

function isSensitiveValue(value: string): boolean {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    // Keep original string if malformed percent-encoding is encountered.
  }

  return (
    decoded.includes("@") ||
    EMAIL_PATTERN.test(decoded) ||
    PHONE_DIGIT_RUN_PATTERN.test(decoded) ||
    TOKEN_LIKE_PATTERN.test(decoded) ||
    UUID_PATTERN.test(decoded)
  );
}

export function isSafeUtmValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 64) {
    return false;
  }
  if (trimmed.includes("%") || trimmed.includes("/") || trimmed.includes(":")) {
    return false;
  }
  if (!SAFE_UTM_VALUE_PATTERN.test(trimmed)) {
    return false;
  }
  return !isSensitiveValue(trimmed);
}

export function sanitizePath(pathname: string): string {
  const rawPath = (pathname || "/").split("#")[0]?.split("?")[0] || "/";
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;

  const segments = normalized.split("/").map((segment) => {
    if (!segment) return "";
    return isSensitiveValue(segment) ? "[redacted]" : segment;
  });

  const cleanPath = segments.join("/").replace(/\/{2,}/g, "/");
  return cleanPath || "/";
}

/**
 * Strips hashes, non-UTM query parameters, and any unsafe UTM values so PII,
 * tokens, emails, phone numbers, or form values are never transmitted to GA4.
 */
export function sanitizeTrackingLocation(
  origin: string,
  pathname: string,
  search: string,
): {
  pagePath: string;
  pageLocation: string;
} {
  const cleanPathname = sanitizePath(pathname);
  const keptParams = new URLSearchParams();

  if (search) {
    const queryPart = search.split("#")[0] ?? "";
    const rawParams = new URLSearchParams(
      queryPart.startsWith("?") ? queryPart.slice(1) : queryPart,
    );
    rawParams.forEach((value, key) => {
      const normalizedKey = key.toLowerCase();
      if (ALLOWED_UTM_PARAMS.has(normalizedKey) && isSafeUtmValue(value)) {
        keptParams.set(normalizedKey, value.trim());
      }
    });
  }

  const query = keptParams.toString();
  const pagePath = query ? `${cleanPathname}?${query}` : cleanPathname;
  return {
    pagePath,
    pageLocation: `${origin}${pagePath}`,
  };
}

export function sanitizePageTitle(title: string): string {
  const sanitized = title
    .replace(EMAIL_PATTERN, "[redacted]")
    .replace(PHONE_DIGIT_RUN_PATTERN, "[redacted]")
    .replace(/\s+/g, " ")
    .trim();

  if (!sanitized) {
    return "Stralynn";
  }

  return sanitized.length > MAX_TITLE_LENGTH
    ? `${sanitized.slice(0, MAX_TITLE_LENGTH).trim()}…`
    : sanitized;
}

/**
 * Strips query parameters and hash fragments from referrer URLs and redacts
 * sensitive path segments before sending `page_referrer` to GA4.
 */
export function sanitizeReferrer(referrer: string): string | undefined {
  const trimmed = referrer.trim();
  if (!trimmed) {
    return undefined;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return undefined;
    }
    const cleanPath = sanitizePath(parsed.pathname);
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return undefined;
  }
}

export function getAnalyticsConsentStatus(): AnalyticsConsentStatus {
  if (typeof window === "undefined") {
    return "unset";
  }
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") {
      return value;
    }
  } catch {
    // Storage access may be restricted by browser privacy settings.
  }
  return "unset";
}

export function hasValidAnalyticsConsent(requireConsent: boolean): boolean {
  if (!requireConsent) {
    return true;
  }
  return getAnalyticsConsentStatus() === "granted";
}

export function clearGoogleAnalyticsCookies(): void {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }
  const cookies = document.cookie ? document.cookie.split(";") : [];
  const hostname = window.location.hostname;
  const domainParts = hostname.split(".");
  const candidateDomains = [hostname, `.${hostname}`];
  if (domainParts.length >= 2) {
    const rootDomain = domainParts.slice(-2).join(".");
    candidateDomains.push(rootDomain, `.${rootDomain}`);
  }

  for (const rawCookie of cookies) {
    const name = rawCookie.split("=")[0]?.trim();
    if (!name || (!name.startsWith("_ga") && name !== "_gid" && !name.startsWith("_gat"))) {
      continue;
    }
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of candidateDomains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

export function ensureGtagFunction(): (...args: unknown[]) => void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Google's gtag.js queue processor expects an IArguments object rather than a plain array.
    window.gtag = function gtag() {
      window.dataLayer = window.dataLayer || [];
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }
  return window.gtag;
}

export function setGaDisableFlag(measurementId: string, disabled: boolean): void {
  if (typeof window === "undefined" || !isValidGa4MeasurementId(measurementId)) {
    return;
  }
  window[`ga-disable-${measurementId.toUpperCase()}`] = disabled;
}

export function applyConsentUpdate(status: "granted" | "denied", measurementId?: string): void {
  if (typeof window === "undefined") {
    return;
  }

  if (measurementId && isValidGa4MeasurementId(measurementId)) {
    setGaDisableFlag(measurementId, status === "denied");
  }

  if (typeof window.gtag === "function" || status === "granted") {
    const gtag = ensureGtagFunction();
    gtag("consent", "update", {
      analytics_storage: status,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  if (status === "denied") {
    clearGoogleAnalyticsCookies();
  }
}

export function setAnalyticsConsent(
  status: "granted" | "denied",
  options?: { reloadIfLoaded?: boolean },
): void {
  if (typeof window === "undefined") {
    return;
  }

  const config = getAnalyticsConfig();
  const wasInitialized = Boolean(window.__stralynnAnalyticsState?.initialized);

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage quota or private-browsing exceptions.
  }

  if (status === "denied") {
    applyConsentUpdate("denied", config.measurementId);
  }

  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: status }));

  // Controlled reload guarantees gtag.js and any internal listeners are fully unloaded
  // when a visitor withdraws previously granted consent via the preferences UI.
  if (status === "denied" && options?.reloadIfLoaded && wasInitialized) {
    window.location.reload();
  }
}

export function openCookiePreferences(): void {
  if (typeof window === "undefined") {
    return;
  }
  const win = window as Window & { __stralynnPendingOpenCookiePrefs?: boolean };
  win.__stralynnPendingOpenCookiePrefs = true;
  window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_OPEN_EVENT));
}

function sanitizeEventParams(params: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    const normalizedKey = key.toLowerCase();
    if (BLOCKED_EVENT_PARAM_KEYS.has(normalizedKey)) {
      continue;
    }
    if (typeof value === "string") {
      if (!isSensitiveValue(value)) {
        clean[key] = value.trim().slice(0, 120);
      }
    } else if (typeof value === "number" || typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * Centralized, typed, consent-aware helper for future GA4 business events.
 * Safe no-op whenever analytics is disabled, unconsented, on unapproved hosts,
 * or on administrative routes.
 */
export function trackAnalyticsEvent<TName extends AnalyticsEventName>(
  eventName: TName,
  params: AnalyticsEventParamsMap[TName],
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const config = getAnalyticsConfig();
  if (!config.enabled || !isValidGa4MeasurementId(config.measurementId)) {
    return false;
  }
  if (!isApprovedProductionHostname(window.location.hostname)) {
    return false;
  }
  if (isAdministrativePath(window.location.pathname)) {
    return false;
  }
  if (!hasValidAnalyticsConsent(config.requireConsent)) {
    return false;
  }
  if (!window.__stralynnAnalyticsState?.initialized || typeof window.gtag !== "function") {
    return false;
  }

  const sanitizedParams = sanitizeEventParams(params as Record<string, unknown>);
  window.gtag("event", eventName, sanitizedParams);
  return true;
}
