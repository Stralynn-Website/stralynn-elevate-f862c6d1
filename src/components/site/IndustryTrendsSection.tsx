import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Pause, Play, Tag } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { formatReadingTime, type IndustryTrendArticle } from "../../data/insights-content";

const INDUSTRY_TRENDS_AUTOPLAY_MS = 1500;
// Embla duration ~25 produces a smooth ~400-500ms horizontal slide transition
const CAROUSEL_TRANSITION_DURATION = 25;

interface IndustryTrendCardProps {
  article: IndustryTrendArticle;
}

export function IndustryTrendCard({ article }: IndustryTrendCardProps) {
  const readingTime = formatReadingTime(article);

  return (
    <Link
      to="/insights/$slug"
      params={{ slug: article.slug }}
      className="group flex flex-col h-full overflow-hidden rounded-2xl md:rounded-3xl border border-border bg-card hover:border-azure/40 transition-all duration-300 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Card Thumbnail */}
      <div className="relative overflow-hidden bg-secondary aspect-[16/10] w-full shrink-0">
        <img
          src={article.heroImage}
          alt={article.imageAlt}
          className="h-full w-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Card Content */}
      <div className="p-6 md:p-7 flex flex-col justify-between flex-grow">
        <div>
          <div className="text-[13px] font-medium text-azure mb-2.5 inline-flex items-center gap-1.5 leading-snug">
            <Tag className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
            <span>{article.category}</span>
          </div>

          <h3 className="font-display text-lg md:text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-foreground group-hover:text-azure transition-colors">
            {article.title}
          </h3>

          <p className="mt-3 text-sm md:text-[15px] text-muted-foreground leading-[1.6] tracking-normal font-normal">
            {article.cardDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs md:text-[13px] font-medium text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-azure/80 shrink-0" aria-hidden="true" />
            <span>{readingTime}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm md:text-[15px] font-semibold text-navy group-hover:text-azure transition-colors">
            <span>Read Article</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

interface IndustryTrendsSectionProps {
  articles: IndustryTrendArticle[];
}

export function IndustryTrendsSection({ articles }: IndustryTrendsSectionProps) {
  const hasMultipleArticles = articles.length > 1;
  const containerRef = useRef<HTMLDivElement>(null);

  const [hasViewportOverflow, setHasViewportOverflow] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [interactionRevision, setInteractionRevision] = useState(0);

  const emblaOptions = useMemo(
    () => ({
      align: "start" as const,
      slidesToScroll: 1,
      loop: hasViewportOverflow && hasMultipleArticles,
      containScroll:
        hasViewportOverflow && hasMultipleArticles ? (false as const) : ("trimSnaps" as const),
      duration: CAROUSEL_TRANSITION_DURATION,
      watchDrag: hasViewportOverflow && hasMultipleArticles,
    }),
    [hasViewportOverflow, hasMultipleArticles],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const updateScrollState = useCallback(() => {
    if (!emblaApi) return;

    if (articles.length <= 1) {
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
  }, [emblaApi, articles.length]);

  // Respect prefers-reduced-motion dynamically without SSR hydration mismatch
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

  // Pause autoplay when browser tab is hidden or inactive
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

  // Pause autoplay when carousel scrolls out of viewport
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

  // Subscribe to Embla lifecycle events for responsive resize, overflow, and drag state
  useEffect(() => {
    if (!emblaApi) return;

    const handleSelect = () => {
      updateScrollState();
      setInteractionRevision((prev) => prev + 1);
    };

    const handleReInitOrResize = () => {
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
    emblaApi.on("init", handleReInitOrResize);
    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleReInitOrResize);
    emblaApi.on("resize", handleReInitOrResize);
    emblaApi.on("pointerDown", handlePointerDown);
    emblaApi.on("pointerUp", handlePointerUp);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateScrollState();
      });
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener("resize", handleReInitOrResize);

    return () => {
      emblaApi.off("init", handleReInitOrResize);
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleReInitOrResize);
      emblaApi.off("resize", handleReInitOrResize);
      emblaApi.off("pointerDown", handlePointerDown);
      emblaApi.off("pointerUp", handlePointerUp);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleReInitOrResize);
    };
  }, [emblaApi, updateScrollState]);

  const isAutoplayEligible = hasMultipleArticles && hasViewportOverflow && !isReducedMotion;
  const canAutoplayNow =
    isAutoplayEligible &&
    !isUserPaused &&
    !isHovering &&
    !isKeyboardFocused &&
    !isDragging &&
    isInViewport &&
    isDocumentVisible;

  // Advance exactly one card every 1500ms; restarts cleanly after manual nav, hover, focus, or drag
  useEffect(() => {
    if (!emblaApi || !canAutoplayNow) {
      return;
    }

    const timerId = window.setTimeout(() => {
      emblaApi.scrollNext();
    }, INDUSTRY_TRENDS_AUTOPLAY_MS);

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
      if (!hasViewportOverflow) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollNext();
      }
    },
    [hasViewportOverflow, scrollPrev, scrollNext],
  );

  // Track keyboard focus without locking autoplay on mouse clicks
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

  if (articles.length === 0) {
    return null;
  }

  const showControls = hasMultipleArticles && hasViewportOverflow;

  return (
    <section id="industry-trends" className="py-20 md:py-28 scroll-mt-24">
      <div
        ref={containerRef}
        className="container-x"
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
        {/* Header & Carousel Controls */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-3xl">
            <div className="eyebrow mb-3">Industry Trends 2026</div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground">
              Industry Trends
            </h2>
            <p className="mt-3.5 text-base md:text-[17px] text-muted-foreground leading-[1.65] font-normal">
              Explore emerging developments in artificial intelligence, enterprise transformation,
              consulting and executive leadership — with practical perspectives on turning industry
              change into sustainable business value.
            </p>
          </div>

          {showControls && (
            <div className="flex items-center gap-2">
              {isAutoplayEligible && (
                <button
                  type="button"
                  onClick={toggleUserPause}
                  aria-pressed={isUserPaused}
                  aria-label={
                    isUserPaused
                      ? "Resume Industry Trends auto-rotation"
                      : "Pause Industry Trends auto-rotation"
                  }
                  title={isUserPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {isUserPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              )}

              <button
                type="button"
                onClick={scrollPrev}
                disabled={!hasViewportOverflow && !canScrollPrev}
                aria-label="Previous Industry Trends article"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollNext}
                disabled={!hasViewportOverflow && !canScrollNext}
                aria-label="Next Industry Trends article"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Carousel Track (1 compact card on mobile, 2 on tablet, 3 on desktop) */}
        <div
          ref={emblaRef}
          onKeyDown={handleKeyDown}
          className="overflow-hidden py-1 -my-1 px-0.5 -mx-0.5 touch-pan-y"
          role="region"
          aria-roledescription={showControls ? "carousel" : undefined}
          aria-label="Industry Trends articles"
        >
          <div className="flex flex-nowrap -ml-6">
            {articles.map((article) => (
              <div
                key={article.slug}
                className="min-w-0 shrink-0 grow-0 pl-6 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <IndustryTrendCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
