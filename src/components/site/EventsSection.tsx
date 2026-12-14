import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Pause,
  Play,
  PlayCircle,
  Video,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { EVENTS, getEffectiveEventStatus, sortEvents, type EventItem } from "../../data/events";
import { EventDetailDialog } from "./EventDetailDialog";
import { Reveal } from "./Reveal";

const AUTOPLAY_INTERVAL_MS = 3000;
// Embla duration ~25 produces a smooth ~450-550ms horizontal slide glide
const CAROUSEL_TRANSITION_DURATION = 25;

interface EventsSectionProps {
  events?: readonly EventItem[];
}

export function EventsSection({ events = EVENTS }: EventsSectionProps) {
  const sortedEvents = useMemo(() => sortEvents(events), [events]);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const hasMoreThanDesktopSlots = sortedEvents.length > 2;
  const containerRef = useRef<HTMLDivElement>(null);

  const [hasViewportOverflow, setHasViewportOverflow] = useState(hasMoreThanDesktopSlots);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(hasMoreThanDesktopSlots);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const [interactionRevision, setInteractionRevision] = useState(0);

  // Seamless looping activates whenever total events exceed visible viewport capacity (>=3 events)
  const canLoop = sortedEvents.length > 2 && hasViewportOverflow;

  const emblaOptions = useMemo(
    () => ({
      align: "start" as const,
      slidesToScroll: 1,
      loop: canLoop,
      containScroll: canLoop ? (false as const) : ("trimSnaps" as const),
      duration: CAROUSEL_TRANSITION_DURATION,
      watchDrag: sortedEvents.length > 1,
    }),
    [canLoop, sortedEvents.length],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);

  const updateScrollState = useCallback(() => {
    if (!emblaApi) return;

    if (sortedEvents.length <= 1) {
      setHasViewportOverflow(false);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }

    const trackWidth = emblaApi.containerNode().getBoundingClientRect().width;
    const totalSlidesWidth = emblaApi
      .slideNodes()
      .reduce((sum, slide) => sum + slide.getBoundingClientRect().width, 0);

    // Slides use negative left margin on track + pl-6 lg:pl-8 padding, so totalSlidesWidth > trackWidth iff overflow exists
    const overflowDetected = trackWidth > 0 && totalSlidesWidth > trackWidth + 4;

    setHasViewportOverflow(overflowDetected);
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());

    if (!overflowDetected && emblaApi.selectedScrollSnap() !== 0) {
      emblaApi.scrollTo(0, true);
    }
  }, [emblaApi, sortedEvents.length]);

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

  const isModalOrLightboxOpen = selectedEvent !== null || isLightboxOpen;
  const isAutoplayEligible = sortedEvents.length > 1 && hasViewportOverflow && !isReducedMotion;
  const canAutoplayNow =
    isAutoplayEligible &&
    !isUserPaused &&
    !isHovering &&
    !isKeyboardFocused &&
    !isDragging &&
    !isModalOrLightboxOpen &&
    isInViewport &&
    isDocumentVisible;

  useEffect(() => {
    if (!emblaApi || !canAutoplayNow) {
      return;
    }

    const timerId = window.setTimeout(() => {
      if (canLoop || emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [emblaApi, canAutoplayNow, canLoop, interactionRevision]);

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

  const handleCloseModal = useCallback(() => {
    setSelectedEvent(null);
    setIsLightboxOpen(false);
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

  // Only pause for keyboard focus (:focus-visible) so clicking arrows never locks autoplay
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

  const showNavArrows = sortedEvents.length > 1 && hasViewportOverflow;
  const showPauseControl = isAutoplayEligible;

  return (
    <section className="py-20 md:py-28 bg-background border-b border-border">
      <div
        ref={containerRef}
        className="container-x"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setInteractionRevision((prev) => prev + 1);
        }}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => {
          setIsDragging(false);
          setInteractionRevision((prev) => prev + 1);
        }}
        onTouchCancel={() => setIsDragging(false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        {/* Section Header + Dynamic Carousel Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-14">
          <Reveal>
            <div>
              <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-3.5">
                <Calendar className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                Events &amp; Engagements
              </div>
              <h2 className="font-sans text-3xl md:text-4xl lg:text-[42px] font-semibold tracking-tight text-foreground leading-[1.15]">
                Upcoming &amp;{" "}
                <span className="font-editorial italic font-normal text-azure">Recent Events</span>
              </h2>
              <p className="font-sans mt-3 text-base md:text-lg text-muted-foreground max-w-2xl font-normal leading-relaxed">
                Interactive sessions, keynote addresses, and leadership forums featuring Alpna
                Doshi.
              </p>
            </div>
          </Reveal>

          {(showNavArrows || showPauseControl) && (
            <div className="flex items-center gap-2 shrink-0">
              {showPauseControl && (
                <button
                  type="button"
                  onClick={toggleUserPause}
                  aria-pressed={isUserPaused}
                  aria-label={
                    isUserPaused ? "Resume events auto-rotation" : "Pause events auto-rotation"
                  }
                  title={isUserPaused ? "Resume auto-rotation" : "Pause auto-rotation"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {isUserPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              )}

              {showNavArrows && (
                <>
                  <button
                    type="button"
                    onClick={scrollPrev}
                    disabled={!canLoop && !canScrollPrev}
                    aria-label="Previous event"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={scrollNext}
                    disabled={!canLoop && !canScrollNext}
                    aria-label="Next event"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-azure/50 hover:text-azure disabled:pointer-events-none disabled:opacity-35 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Embla Carousel Viewport */}
        <div
          ref={emblaRef}
          onKeyDown={handleKeyDown}
          className="overflow-hidden py-1 -my-1 px-0.5 -mx-0.5 touch-pan-y"
          role="region"
          aria-roledescription={showNavArrows ? "carousel" : undefined}
          aria-label="Upcoming and recent Stralynn events"
        >
          <div className="flex flex-nowrap -ml-6 lg:-ml-8">
            {sortedEvents.map((event) => {
              const effectiveStatus = getEffectiveEventStatus(event);
              const isContain = event.thumbnailFit === "contain";
              const imgClassName = isContain
                ? "h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                : "h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105";

              return (
                <div
                  key={event.id}
                  className="min-w-0 shrink-0 grow-0 pl-6 lg:pl-8 basis-full md:basis-1/2"
                >
                  <div className="group flex flex-col sm:flex-row md:flex-col lg:flex-row items-center sm:items-start md:items-center lg:items-start gap-6 lg:gap-7 p-6 sm:p-7 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 h-full">
                    {/* Event Poster / Cover (~4:5 Aspect Ratio matching compact Books banner) */}
                    <div
                      className={`w-32 sm:w-36 md:w-36 lg:w-40 shrink-0 aspect-[4/5] rounded-2xl overflow-hidden shadow-elegant border border-border/80 relative ${
                        event.thumbnailBg ? "" : "bg-background"
                      } ${isContain ? "p-1.5" : ""}`}
                      style={event.thumbnailBg ? { backgroundColor: event.thumbnailBg } : undefined}
                    >
                      {event.hasModal ? (
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          aria-haspopup="dialog"
                          aria-label={`View details for ${event.title}`}
                          className="flex items-center justify-center h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <img
                            src={event.image}
                            alt={event.imageAlt}
                            className={imgClassName}
                            loading="lazy"
                          />
                        </button>
                      ) : event.eventLink ? (
                        <a
                          href={event.eventLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          aria-hidden="true"
                          className="flex items-center justify-center h-full w-full"
                        >
                          <img
                            src={event.image}
                            alt={event.imageAlt}
                            className={imgClassName}
                            loading="lazy"
                          />
                        </a>
                      ) : (
                        <img
                          src={event.image}
                          alt={event.imageAlt}
                          className={
                            isContain
                              ? "h-full w-full object-contain object-center"
                              : "h-full w-full object-cover object-center"
                          }
                          loading="lazy"
                        />
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch text-center sm:text-left md:text-center lg:text-left">
                      <div>
                        {/* Status Badge & Location / Platform */}
                        <div className="flex flex-wrap items-center justify-center sm:justify-start md:justify-center lg:justify-start gap-2 mb-2">
                          {effectiveStatus === "Upcoming" ? (
                            <span className="font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-azure/10 text-azure border border-azure/30">
                              <span className="h-1.5 w-1.5 rounded-full bg-azure animate-pulse" />
                              Upcoming
                            </span>
                          ) : (
                            <span className="font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
                              Completed
                            </span>
                          )}

                          {event.platform && (
                            <span className="font-sans inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
                              {event.attendanceMode === "in-person" ? (
                                <MapPin
                                  className="h-3 w-3 text-azure shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Video className="h-3 w-3 text-azure shrink-0" aria-hidden="true" />
                              )}
                              {event.platform}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                          {event.hasModal ? (
                            <button
                              type="button"
                              onClick={() => setSelectedEvent(event)}
                              aria-haspopup="dialog"
                              className="hover:text-azure transition-colors text-center sm:text-left md:text-center lg:text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                            >
                              {event.title}
                            </button>
                          ) : event.eventLink ? (
                            <a
                              href={event.eventLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-azure transition-colors"
                            >
                              {event.title}
                            </a>
                          ) : (
                            event.title
                          )}
                        </h3>

                        {/* Editorial Subtitle */}
                        {event.subtitle && (
                          <p className="font-editorial italic text-base sm:text-[17px] text-azure font-normal mt-1 leading-snug">
                            {event.subtitle}
                          </p>
                        )}

                        {/* Concise Card Description */}
                        {event.description && (
                          <p className="font-sans mt-2.5 text-xs sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-3">
                            {event.description}
                          </p>
                        )}

                        {/* Date, Time & Organizer */}
                        <div className="font-sans mt-3 space-y-1 text-xs text-muted-foreground">
                          <div className="flex flex-wrap items-center justify-center sm:justify-start md:justify-center lg:justify-start gap-1.5 font-medium text-foreground">
                            <Calendar
                              className="h-3.5 w-3.5 text-azure shrink-0"
                              aria-hidden="true"
                            />
                            <span>{event.date}</span>
                            {event.time && (
                              <>
                                <span className="text-border">·</span>
                                <Clock
                                  className="h-3.5 w-3.5 text-azure shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{event.time}</span>
                              </>
                            )}
                          </div>
                          {event.host && (
                            <p className="line-clamp-1 font-normal">Hosted by {event.host}</p>
                          )}
                        </div>
                      </div>

                      {/* Card CTA Row */}
                      <div className="pt-5 mt-auto flex flex-wrap items-center justify-center sm:justify-start md:justify-center lg:justify-start gap-2.5">
                        {event.hasModal ? (
                          <button
                            type="button"
                            onClick={() => setSelectedEvent(event)}
                            aria-haspopup="dialog"
                            aria-label={`View details for ${event.title}`}
                            className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span>{event.cta || "View Event"}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </button>
                        ) : (
                          event.eventLink && (
                            <a
                              href={event.eventLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm"
                              aria-label={`${event.cta || "View Event"} — ${event.title} (opens in a new tab)`}
                            >
                              <span>{event.cta || "View Event"}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </a>
                          )
                        )}

                        {event.recordingUrl && (
                          <a
                            href={event.recordingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch recording for ${event.title} on YouTube (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:border-azure/50 hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <PlayCircle
                              className="h-4 w-4 text-azure shrink-0"
                              aria-hidden="true"
                            />
                            <span>Watch Recording</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Event Detail Modal & Photo Lightbox */}
      <EventDetailDialog
        event={selectedEvent}
        onClose={handleCloseModal}
        onLightboxChange={setIsLightboxOpen}
      />
    </section>
  );
}
