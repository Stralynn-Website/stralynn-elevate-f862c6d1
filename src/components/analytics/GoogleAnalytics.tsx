import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  GA_SCRIPT_ID,
  applyConsentUpdate,
  ensureGtagFunction,
  getAnalyticsConfig,
  hasValidAnalyticsConsent,
  isAdministrativePath,
  isApprovedProductionHostname,
  isValidGa4MeasurementId,
  sanitizePageTitle,
  sanitizeReferrer,
  sanitizeTrackingLocation,
  setGaDisableFlag,
  type AnalyticsConsentStatus,
} from "./analytics-config";

function sendSanitizedPageView(
  pagePath: string,
  pageLocation: string,
  pageReferrer?: string,
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const payload: Record<string, string> = {
    page_path: pagePath,
    page_location: pageLocation,
    page_title: sanitizePageTitle(document.title),
  };

  if (pageReferrer) {
    payload.page_referrer = pageReferrer;
  }

  window.gtag("event", "page_view", payload);
}

function initializeGa4Once(
  measurementId: string,
  initialPagePath: string,
  initialPageLocation: string,
  initialReferrer?: string,
): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }

  if (window.__stralynnAnalyticsState?.initialized) {
    return true;
  }

  const existingScript =
    document.getElementById(GA_SCRIPT_ID) ||
    document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`);

  setGaDisableFlag(measurementId, false);
  const gtag = ensureGtagFunction();

  if (existingScript) {
    window.__stralynnAnalyticsState = {
      initialized: true,
      measurementId,
      lastTrackedPath: initialPagePath,
      lastTrackedLocation: initialPageLocation,
    };
    return true;
  }

  // Establish Consent Mode v2 defaults before gtag.js configures the property.
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  // Explicitly disable advertising features and Google Signals.
  gtag("set", "allow_google_signals", false);
  gtag("set", "allow_ad_personalization_signals", false);

  gtag("js", new Date());

  // Disable automatic config-time page views so SPA routing sends exactly one sanitized page_view.
  gtag("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_flags: "SameSite=Lax;Secure",
  });

  const script = document.createElement("script");
  script.id = GA_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.onerror = () => {
    // Analytics script blocking or network errors must never interrupt site operation.
  };

  const target = document.head || document.documentElement;
  target.appendChild(script);

  window.__stralynnAnalyticsState = {
    initialized: true,
    measurementId,
    lastTrackedPath: initialPagePath,
    lastTrackedLocation: initialPageLocation,
  };

  // Send exactly one sanitized initial page_view after affirmative consent.
  sendSanitizedPageView(initialPagePath, initialPageLocation, initialReferrer);

  return true;
}

/**
 * Centralized direct Google Analytics 4 (gtag.js) integration.
 * Renders null to prevent SSR/hydration mismatches and enforces feature-flag,
 * hostname, administrative-route, consent, PII-sanitization, and single-load guards.
 */
export function GoogleAnalytics() {
  const location = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      searchStr: state.location.searchStr ?? "",
    }),
  });

  const [consentRevision, setConsentRevision] = useState(0);
  const lastConsentAppliedRef = useRef<"granted" | "denied" | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const handleConsentChange = (event: Event) => {
      const detail = (event as CustomEvent<AnalyticsConsentStatus | undefined>).detail;
      if (detail === "granted" || detail === "denied") {
        try {
          window.localStorage.setItem(CONSENT_STORAGE_KEY, detail);
        } catch {
          // Ignore storage exceptions.
        }
      }
      setConsentRevision((prev) => prev + 1);
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
        setConsentRevision((prev) => prev + 1);
      }
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const config = getAnalyticsConfig();
    if (!config.enabled || !isValidGa4MeasurementId(config.measurementId)) {
      return;
    }

    if (!isApprovedProductionHostname(window.location.hostname)) {
      return;
    }

    if (isAdministrativePath(location.pathname)) {
      setGaDisableFlag(config.measurementId, true);
      return;
    }

    const alreadyInitialized = Boolean(window.__stralynnAnalyticsState?.initialized);

    if (!hasValidAnalyticsConsent(config.requireConsent)) {
      if (alreadyInitialized && lastConsentAppliedRef.current !== "denied") {
        applyConsentUpdate("denied", config.measurementId);
        lastConsentAppliedRef.current = "denied";
      } else {
        setGaDisableFlag(config.measurementId, true);
      }
      return;
    }

    const { pagePath, pageLocation } = sanitizeTrackingLocation(
      window.location.origin,
      location.pathname,
      location.searchStr,
    );

    if (!alreadyInitialized) {
      let cancelled = false;
      // Wait one animation frame so route head metadata updates document.title accurately.
      const frameId = window.requestAnimationFrame(() => {
        if (cancelled || !hasValidAnalyticsConsent(config.requireConsent)) {
          return;
        }
        const initialReferrer = sanitizeReferrer(document.referrer);
        initializeGa4Once(config.measurementId, pagePath, pageLocation, initialReferrer);
        lastConsentAppliedRef.current = "granted";
      });

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(frameId);
      };
    }

    if (lastConsentAppliedRef.current === "denied") {
      applyConsentUpdate("granted", config.measurementId);
      lastConsentAppliedRef.current = "granted";
    } else {
      // Ensure tracking resumes after returning from an excluded administrative route.
      setGaDisableFlag(config.measurementId, false);
    }

    const state = window.__stralynnAnalyticsState;
    if (!state || state.lastTrackedPath === pagePath) {
      return;
    }

    let cancelled = false;
    const frameId = window.requestAnimationFrame(() => {
      if (cancelled || !window.__stralynnAnalyticsState) {
        return;
      }
      if (!hasValidAnalyticsConsent(config.requireConsent)) {
        return;
      }
      if (isAdministrativePath(location.pathname)) {
        return;
      }

      const previousLocation = window.__stralynnAnalyticsState.lastTrackedLocation ?? undefined;
      window.__stralynnAnalyticsState.lastTrackedPath = pagePath;
      window.__stralynnAnalyticsState.lastTrackedLocation = pageLocation;
      sendSanitizedPageView(pagePath, pageLocation, previousLocation);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname, location.searchStr, consentRevision]);

  return null;
}
