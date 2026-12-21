import { useNavigate, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ASSESSMENT_ROUTE, INVITATION_CONFIG } from "../../data/ai-readiness-assessment";
import { getAnalyticsConfig, getAnalyticsConsentStatus } from "../analytics/analytics-config";
import { CompassMark } from "../assessment/CompassMark";

function safeGetSessionFlag(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function safeSetSessionFlag(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key, "1");
  } catch {
    // Gracefully ignore restricted storage environments.
  }
}

/**
 * Called when the visitor begins or completes the assessment so automatic
 * invitation popups are suppressed for the remainder of the tab session.
 */
export function markAssessmentSessionEngaged(): void {
  safeSetSessionFlag(INVITATION_CONFIG.sessionAssessmentEngagedKey);
}

export function isInvitationEligiblePath(pathname: string): boolean {
  const normalized = pathname.trim().toLowerCase().replace(/\/+$/, "") || "/";

  for (const prefix of INVITATION_CONFIG.excludedPathPrefixes) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      return false;
    }
  }

  if (INVITATION_CONFIG.eligibleExactPaths.has(normalized)) {
    return true;
  }

  return INVITATION_CONFIG.eligiblePathPrefixes.some((prefix) => normalized.startsWith(prefix));
}

function isCookieConsentVisibleOrUnresolved(): boolean {
  if (typeof document === "undefined") return true;
  if (document.getElementById("cookie-consent-heading")) {
    return true;
  }
  const config = getAnalyticsConfig();
  if (config.requireConsent && getAnalyticsConsentStatus() === "unset") {
    return true;
  }
  return false;
}

function isAnotherModalOpen(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(document.querySelector('[role="dialog"], [role="alertdialog"]'));
}

function isUserInteractingWithForm(): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement as HTMLElement | null;
  if (!active) return false;
  const tag = active.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || active.isContentEditable;
}

/**
 * Intelligent, accessible invitation modal for the Stralynn AI Readiness Compass.
 * Triggers only on eligible public pages after both active engagement (30s) and
 * scroll depth (40%) thresholds are satisfied, with strict suppression safeguards.
 */
export function AIReadinessInvitation() {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  const activeMsRef = useRef(0);
  const reachedScrollRef = useRef(false);
  const lastTickRef = useRef<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const closeAndDismiss = useCallback(() => {
    setOpen(false);
    safeSetSessionFlag(INVITATION_CONFIG.sessionDismissedKey);
    if (openerRef.current && typeof openerRef.current.focus === "function") {
      openerRef.current.focus();
      openerRef.current = null;
    }
  }, []);

  const handleStartFromPopup = useCallback(() => {
    safeSetSessionFlag(INVITATION_CONFIG.sessionDismissedKey);
    markAssessmentSessionEngaged();
    setOpen(false);
    navigate({ to: ASSESSMENT_ROUTE });
  }, [navigate]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Reset per-route scroll check, keep active engagement accumulated only on eligible routes
    reachedScrollRef.current = false;
    lastTickRef.current = document.visibilityState === "visible" ? Date.now() : null;

    if (!isInvitationEligiblePath(pathname)) {
      return;
    }

    const isSuppressed = () =>
      safeGetSessionFlag(INVITATION_CONFIG.sessionShownKey) ||
      safeGetSessionFlag(INVITATION_CONFIG.sessionDismissedKey) ||
      safeGetSessionFlag(INVITATION_CONFIG.sessionAssessmentEngagedKey);

    if (isSuppressed()) {
      return;
    }

    const updateScroll = () => {
      const docEl = document.documentElement;
      const scrollable = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const ratio = window.scrollY / scrollable;
      if (ratio >= INVITATION_CONFIG.minScrollRatio) {
        reachedScrollRef.current = true;
      }
    };

    const handleVisibility = () => {
      lastTickRef.current = document.visibilityState === "visible" ? Date.now() : null;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    const intervalId = window.setInterval(() => {
      if (isSuppressed() || !isInvitationEligiblePath(pathname)) {
        return;
      }

      if (document.visibilityState === "visible") {
        const now = Date.now();
        if (lastTickRef.current !== null) {
          activeMsRef.current += Math.min(2000, now - lastTickRef.current);
        }
        lastTickRef.current = now;
      } else {
        lastTickRef.current = null;
        return;
      }

      if (
        activeMsRef.current >= INVITATION_CONFIG.minActiveEngagementMs &&
        reachedScrollRef.current &&
        !isCookieConsentVisibleOrUnresolved() &&
        !isAnotherModalOpen() &&
        !isUserInteractingWithForm()
      ) {
        openerRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        safeSetSessionFlag(INVITATION_CONFIG.sessionShownKey);
        setOpen(true);
      }
    }, 1000);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [pathname]);

  if (!isInvitationEligiblePath(pathname) && !open) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          closeAndDismiss();
        }
      }}
    >
      <DialogContent
        className="w-[calc(100vw-2rem)] sm:max-w-[460px] rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-elegant"
        onEscapeKeyDown={() => closeAndDismiss()}
        onPointerDownOutside={() => closeAndDismiss()}
      >
        <div className="flex items-center gap-3 mb-4">
          <CompassMark className="h-10 w-10 shrink-0" theme="light" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-azure">
            STRALYNN | COMPLIMENTARY ASSESSMENT
          </span>
        </div>

        <DialogTitle className="font-display text-2xl font-semibold tracking-tight leading-snug text-foreground">
          Your next AI investment deserves a clear direction.
        </DialogTitle>

        <DialogDescription className="mt-2.5 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
          Discover your organization&apos;s readiness across strategy, data, technology, governance,
          people, and execution.
        </DialogDescription>

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleStartFromPopup}
            className="group inline-flex flex-1 min-h-[46px] items-center justify-center gap-2 rounded-full gradient-hero px-6 py-2.5 text-sm font-semibold text-cream hover:opacity-95 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span>Assess Your AI Readiness</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={closeAndDismiss}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Maybe Later
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
