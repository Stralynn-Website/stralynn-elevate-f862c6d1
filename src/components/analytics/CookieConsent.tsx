import { Link } from "@tanstack/react-router";
import { ShieldCheck, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CONSENT_CHANGE_EVENT,
  CONSENT_STORAGE_KEY,
  COOKIE_PREFERENCES_OPEN_EVENT,
  getAnalyticsConfig,
  getAnalyticsConsentStatus,
  setAnalyticsConsent,
  type AnalyticsConsentStatus,
} from "./analytics-config";

const STATUS_LABELS: Record<AnalyticsConsentStatus, string> = {
  granted: "Analytics accepted",
  denied: "Optional cookies rejected",
  unset: "Not yet selected",
};

/**
 * Lightweight, accessible Cookie & Analytics Preferences interface.
 * Renders nothing during SSR to guarantee zero hydration mismatch.
 */
export function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [openedManually, setOpenedManually] = useState(false);
  const [status, setStatus] = useState<AnalyticsConsentStatus>("unset");
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const closeManualPanel = useCallback(() => {
    setIsOpen(false);
    setOpenedManually(false);
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    const currentStatus = getAnalyticsConsentStatus();
    const config = getAnalyticsConfig();
    setStatus(currentStatus);

    const pendingOpen = (window as Window & { __stralynnPendingOpenCookiePrefs?: boolean })
      .__stralynnPendingOpenCookiePrefs;

    if (pendingOpen) {
      (
        window as Window & { __stralynnPendingOpenCookiePrefs?: boolean }
      ).__stralynnPendingOpenCookiePrefs = false;
      setOpenedManually(true);
      setIsOpen(true);
    } else if (config.requireConsent && currentStatus === "unset") {
      setIsOpen(true);
      setOpenedManually(false);
    }

    const handleConsentChange = () => {
      setStatus(getAnalyticsConsentStatus());
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
        const nextStatus = getAnalyticsConsentStatus();
        setStatus(nextStatus);
        if (nextStatus === "granted" || nextStatus === "denied") {
          setIsOpen(false);
          setOpenedManually(false);
        }
      }
    };

    const handleOpenPreferences = () => {
      (
        window as Window & { __stralynnPendingOpenCookiePrefs?: boolean }
      ).__stralynnPendingOpenCookiePrefs = false;
      lastFocusedRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setStatus(getAnalyticsConsentStatus());
      setOpenedManually(true);
      setIsOpen(true);
    };

    window.addEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
    window.addEventListener("storage", handleStorage);
    window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(CONSENT_CHANGE_EVENT, handleConsentChange);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, handleOpenPreferences);
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !openedManually) {
      return;
    }

    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeManualPanel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, openedManually, closeManualPanel]);

  const handleAccept = useCallback(() => {
    setAnalyticsConsent("granted");
    setStatus("granted");
    setIsOpen(false);
    setOpenedManually(false);
    if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, []);

  const handleReject = useCallback(() => {
    const wasGranted = status === "granted";
    setStatus("denied");
    setIsOpen(false);
    setOpenedManually(false);
    setAnalyticsConsent("denied", { reloadIfLoaded: wasGranted });
    if (!wasGranted && lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [status]);

  if (!mounted || !isOpen) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-labelledby="cookie-consent-heading"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 z-40 sm:w-[calc(100vw-3rem)] sm:max-w-[440px] rounded-2xl border border-border bg-card/98 backdrop-blur-md text-card-foreground shadow-elegant p-4 sm:p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-azure/10 text-azure">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="cookie-consent-heading"
              className="font-display text-[15px] sm:text-base font-semibold tracking-tight text-foreground leading-snug"
            >
              Your Privacy Matters
            </h2>
            {openedManually && (
              <p className="font-sans text-xs text-muted-foreground mt-0.5">
                Current preference:{" "}
                <span className="font-medium text-foreground">{STATUS_LABELS[status]}</span>
              </p>
            )}
          </div>
        </div>

        {openedManually && (
          <button
            type="button"
            onClick={closeManualPanel}
            aria-label="Close cookie preferences"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        id="cookie-consent-description"
        className="mt-2.5 space-y-1.5 font-sans text-[12px] sm:text-[13px] text-muted-foreground leading-relaxed"
      >
        <p>We use essential technologies to ensure our website functions properly.</p>
        <p>
          Optional analytics help us understand website usage and improve your browsing experience.
          These are enabled only with your consent.
        </p>
        <p>
          You can change your preferences at any time.{" "}
          <Link
            to="/privacy-notice"
            className="font-medium text-azure underline underline-offset-2 hover:text-navy transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Privacy Notice
          </Link>
        </p>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleReject}
          className="inline-flex min-h-[40px] items-center justify-center rounded-full border-2 border-navy bg-background px-3.5 py-2 text-xs sm:text-[13px] font-semibold text-navy hover:bg-navy hover:text-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Reject Optional
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="inline-flex min-h-[40px] items-center justify-center rounded-full border-2 border-navy bg-background px-3.5 py-2 text-xs sm:text-[13px] font-semibold text-navy hover:bg-navy hover:text-cream transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Accept Analytics
        </button>
      </div>
    </div>
  );
}
