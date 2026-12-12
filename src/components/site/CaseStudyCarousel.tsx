import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Pause, Play } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import type { CaseStudy, CaseStudyCategory } from "../../data/case-studies";

const AUTOPLAY_INTERVAL_MS = 2500;
// Embla duration ~25 produces a smooth ~450-550ms horizontal slide glide
const CAROUSEL_TRANSITION_DURATION = 25;

interface CaseStudyCategoryCarouselProps {
  index: number;
  category: CaseStudyCategory;
  items: CaseStudy[];
}

export function CaseStudyCategoryCarousel({
  index,
  category,
  items,
}: CaseStudyCategoryCarouselProps) {
  const hasMoreThanThree = items.length > 3;
  const containerRef = useRef<HTMLDivElement>(null);

  const emblaOptions = useMemo(
    () => ({
      align: "start" as const,
      slidesToScroll: 1,
      loop: hasMoreThanThree,
      containScroll: hasMoreThanThree ? (false as const) : ("trimSnaps" as const),
      duration: CAROUSEL_TRANSITION_DURATION,
      watchDrag: items.length > 1,
    }),
    [hasMoreThanThree, items.length],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [hasViewportOverflow, setHasViewportOverflow] = useState(hasMoreThanThree);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [interactionRevision, setInteractionRevision] = useState(0);

  const updateScrollState = useCallback(() => {
    if (!emblaApi) return;

    if (items.length <= 1) {
      setHasViewportOverflow(false);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }

    const trackWidth = emblaApi.containerNode().getBoundingClientRect().width;
    const totalSlidesWidth = emblaApi
      .slideNodes()
      .reduce((sum, slide) => sum + slide.getBoundingClientRect().width, 0);

    // Track has -ml-6 and slides have pl-6, so sum(slideWidths) > trackWidth iff slides exceed viewport slots
    const overflowDetected = trackWidth > 0 && totalSlidesWidth > trackWidth + 4;

    setHasViewportOverflow(overflowDetected);
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());

    if (!overflowDetected && emblaApi.selectedScrollSnap() !== 0) {
      emblaApi.scrollTo(0, true);
    }
  }, [emblaApi, items.length]);

  // Respect prefers-reduced-motion dynamically without SSR mismatch
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setIsReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Pause autoplay when browser tab becomes inactive or hidden
  useEffect(() => {
    if (typeof document === "undefined") return;
    setIsDocumentVisible(!document.hidden);

    const handleVisibilityChange = () => {
      setIsDocumentVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Pause autoplay when carousel is outside the visible viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Subscribe to Embla lifecycle events for overflow, resize, and drag state
  useEffect(() => {
    if (!emblaApi) return;

    const handleSelect = () => {
      updateScrollState();
      setInteractionRevision((prev) => prev + 1);
    };

    const handleReInit = () => {
      updateScrollState();
    };

    const handlePointerDown = () => {
      setIsDragging(true);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      setInteractionRevision((prev) => prev + 1);
    };

    updateScrollState();
    emblaApi.on("init", handleReInit);
    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleReInit);
    emblaApi.on("resize", handleReInit);
    emblaApi.on("pointerDown", handlePointerDown);
    emblaApi.on("pointerUp", handlePointerUp);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateScrollState();
      });
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener("resize", handleReInit);

    return () => {
      emblaApi.off("init", handleReInit);
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleReInit);
      emblaApi.off("resize", handleReInit);
      emblaApi.off("pointerDown", handlePointerDown);
      emblaApi.off("pointerUp", handlePointerUp);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleReInit);
    };
  }, [emblaApi, updateScrollState]);

  const isAutoplayEligible = hasMoreThanThree && hasViewportOverflow && !isReducedMotion;
  const canAutoplayNow =
    isAutoplayEligible &&
    !isUserPaused &&
    !isHovering &&
    !isKeyboardFocused &&
    !isDragging &&
    isInViewport &&
    isDocumentVisible;

  // Schedule single-card advancement; resets cleanly on manual navigation, hover, drag, or pause
  useEffect(() => {
    if (!emblaApi || !canAutoplayNow) {
      return;
    }

    const timerId = window.setTimeout(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [emblaApi, canAutoplayNow, interactionRevision]);

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    setInteractionRevision((prev) => prev + 1);
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    setInteractionRevision((prev) => prev + 1);
  }, [emblaApi]);

  const toggleUserPause = useCallback(() => {
    setIsUserPaused((prev) => !prev);
    setInteractionRevision((prev) => prev + 1);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  // Only pause for keyboard focus (:focus-visible), so mouse clicks on arrows never lock autoplay
  const handleFocus = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
      setIsKeyboardFocused(true);
    }
  }, []);

  const handleBlur = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsKeyboardFocused(false);
    }
  }, []);

  const showNavArrows = items.length > 1 && hasViewportOverflow;
  const showPauseControl = isAutoplayEligible;
  const categoryNumber = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => {
        setIsDragging(false);
        setInteractionRevision((prev) => prev + 1);
      }}
      onTouchCancel={() => setIsDragging(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {/* Category Header */}
      <div className="flex items-end justify-between gap-4 pb-4 mb-7 border-b border-border/80">
        <div>
          <div className="text-xs font-semibold tracking-[0.14em] text-azure tabular-nums mb-1">
            {categoryNumber}
          </div>
          <h3 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.2] tracking-[-0.015em] text-foreground">
            {category}
          </h3>
        </div>

        {/* Navigation & Autoplay Controls — hidden when all cards fit in viewport */}
        {(showNavArrows || showPauseControl) && (
          <div className="flex items-center gap-2">
            {showPauseControl && (
              <button
                type="button"
                onClick={toggleUserPause}
                aria-pressed={isUserPaused}
                aria-label={
                  isUserPaused
                    ? `Resume ${category} case studies auto-rotation`
                    : `Pause ${category} case studies auto-rotation`
                }
                title={isUserPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isUserPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
            {showNavArrows && (
              <>
                <button
                  type="button"
                  onClick={scrollPrev}
                  disabled={!hasMoreThanThree && !canScrollPrev}
                  aria-label={`Previous ${category} case study`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  disabled={!hasMoreThanThree && !canScrollNext}
                  aria-label={`Next ${category} case study`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Horizontal Track (never wraps; touch-pan-y preserves normal vertical page scrolling) */}
      <div
        ref={emblaRef}
        onKeyDown={handleKeyDown}
        className="overflow-hidden py-1 -my-1 px-0.5 -mx-0.5 touch-pan-y"
        role="region"
        aria-roledescription={showNavArrows ? "carousel" : undefined}
        aria-label={`${category} case studies`}
      >
        <div className="flex flex-nowrap -ml-6">
          {items.map((cs) => (
            <div
              key={cs.slug}
              className="min-w-0 shrink-0 grow-0 pl-6 basis-full md:basis-1/2 lg:basis-1/3"
            >
              <Link
                to="/insights/case-studies/$slug"
                params={{ slug: cs.slug }}
                className="group flex flex-col h-full overflow-hidden rounded-2xl md:rounded-3xl border border-border bg-card hover:border-azure/40 transition-all duration-300 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* Card Thumbnail */}
                <div className="relative overflow-hidden bg-secondary aspect-[16/10] w-full shrink-0">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-7 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="text-[13px] font-medium text-muted-foreground mb-2.5 inline-flex items-center gap-1.5 leading-snug">
                      <Building2 className="h-3.5 w-3.5 text-azure shrink-0" />
                      <span>{cs.clientDescriptor}</span>
                    </div>
                    <h4 className="font-display text-lg md:text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-foreground group-hover:text-azure transition-colors">
                      {cs.title}
                    </h4>
                    <p className="mt-3 text-sm md:text-[15px] text-muted-foreground leading-[1.6] tracking-normal font-normal">
                      {cs.cardDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-sm md:text-[15px] font-semibold text-navy group-hover:text-azure transition-colors">
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
