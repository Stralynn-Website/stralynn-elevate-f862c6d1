import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Expand,
  ExternalLink,
  Images,
  MapPin,
  Play,
  PlayCircle,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getBookBySlug, getFullBookTitle, type Book } from "../../data/alpna-books";
import {
  getEffectiveEventStatus,
  getYouTubeEmbedUrl,
  type EventGalleryImage,
  type EventItem,
} from "../../data/events";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { BookPlatformLinks } from "./BookPlatformLinks";

interface EventDetailDialogProps {
  event: EventItem | null;
  onClose: () => void;
  onLightboxChange?: (isOpen: boolean) => void;
}

interface EventGalleryLightboxProps {
  gallery: EventGalleryImage[];
  activeIndex: number | null;
  eventTitle: string;
  onSelectIndex: (nextIndex: number) => void;
  onClose: () => void;
  returnFocusRef: React.MutableRefObject<HTMLButtonElement | null>;
}

function EventGalleryLightbox({
  gallery,
  activeIndex,
  eventTitle,
  onSelectIndex,
  onClose,
  returnFocusRef,
}: EventGalleryLightboxProps) {
  const isOpen = activeIndex !== null && gallery[activeIndex] !== undefined;
  const activeImage = isOpen ? gallery[activeIndex] : undefined;
  const total = gallery.length;

  const goPrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onSelectIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onSelectIndex, total]);

  const goNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onSelectIndex((activeIndex + 1) % total);
  }, [activeIndex, onSelectIndex, total]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, goPrev, goNext]);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        onCloseAutoFocus={(e) => {
          if (returnFocusRef.current) {
            e.preventDefault();
            returnFocusRef.current.focus();
          }
        }}
        className="max-w-4xl w-[94vw] max-h-[92vh] bg-navy-deep border-cream/20 text-cream p-4 sm:p-6 sm:rounded-2xl overflow-hidden flex flex-col gap-4 z-[60]"
      >
        <DialogHeader className="text-left space-y-1 pr-8 shrink-0">
          <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider text-cyan-glow font-semibold">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Event Highlight {activeIndex !== null ? activeIndex + 1 : 1} / {total}
            </span>
          </div>
          <DialogTitle className="font-sans text-base sm:text-lg font-semibold text-cream leading-snug">
            {eventTitle}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Enlarged photograph {activeIndex !== null ? activeIndex + 1 : 1} of {total} from{" "}
            {eventTitle}. Use previous and next controls or arrow keys to browse.
          </DialogDescription>
        </DialogHeader>

        {activeImage && (
          <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-xl bg-black/45 border border-cream/10 p-2 sm:p-4">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg select-none"
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 shrink-0">
          <p className="font-sans text-xs sm:text-sm text-cream/85 leading-relaxed">
            {activeImage?.caption || activeImage?.alt}
          </p>

          {total > 1 && (
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
              <span className="font-sans text-xs font-medium text-cream/70 tabular-nums mr-1">
                {(activeIndex ?? 0) + 1} / {total}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous event photograph"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream hover:bg-cream/20 hover:border-cyan-glow/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next event photograph"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream hover:bg-cream/20 hover:border-cyan-glow/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function EventDetailDialog({ event, onClose, onLightboxChange }: EventDetailDialogProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const triggerRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const lastFocusedTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
    setIsVideoLoaded(false);
    onLightboxChange?.(false);
  }, [event?.id, onLightboxChange]);

  const openLightbox = useCallback(
    (index: number) => {
      lastFocusedTriggerRef.current = triggerRefs.current[index] ?? null;
      setLightboxIndex(index);
      onLightboxChange?.(true);
    },
    [onLightboxChange],
  );

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    onLightboxChange?.(false);
  }, [onLightboxChange]);

  const featuredBooks = useMemo<Book[]>(() => {
    const ids = event?.modalDetails?.featuredBookIds ?? [];
    return ids.map((id) => getBookBySlug(id)).filter((book): book is Book => book !== undefined);
  }, [event?.modalDetails?.featuredBookIds]);

  const effectiveStatus = event ? getEffectiveEventStatus(event) : "Completed";
  const gallery = event?.modalDetails?.gallery ?? [];
  const hasRichSections = gallery.length > 0 || featuredBooks.length > 0;
  const dialogSizeClass = hasRichSections
    ? "max-w-lg md:max-w-3xl lg:max-w-5xl"
    : "max-w-lg md:max-w-3xl lg:max-w-4xl";

  return (
    <Dialog
      open={event !== null}
      onOpenChange={(open) => {
        if (!open) {
          setLightboxIndex(null);
          setIsVideoLoaded(false);
          onLightboxChange?.(false);
          onClose();
        }
      }}
    >
      <DialogContent
        className={`${dialogSizeClass} max-h-[90vh] overflow-y-auto sm:rounded-2xl p-6 sm:p-8 bg-background border-border`}
      >
        {event && (
          <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr] md:gap-8 items-start">
              {/* LEFT COLUMN: Cover / Poster + External Action Links */}
              <div className="flex flex-col items-center md:items-start gap-3.5">
                <div
                  className={`w-full rounded-2xl overflow-hidden border border-border shadow-soft flex items-center justify-center p-1.5 sm:p-2 ${
                    event.thumbnailBg ? "" : "bg-secondary/10"
                  }`}
                  style={event.thumbnailBg ? { backgroundColor: event.thumbnailBg } : undefined}
                >
                  <img
                    src={event.image}
                    alt={event.imageAlt}
                    className="w-full h-auto max-h-[460px] object-contain object-center rounded-xl"
                  />
                </div>

                {event.modalDetails?.coverRepresentativeNote && (
                  <p className="font-sans text-[11px] leading-relaxed text-muted-foreground text-center md:text-left">
                    {event.modalDetails.coverRepresentativeNote}
                  </p>
                )}

                {/* Desktop External Links */}
                <div className="hidden md:flex flex-col gap-2.5 w-full">
                  {event.modalDetails?.linkedInUrl && (
                    <a
                      href={event.modalDetails.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-sans inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity w-full shadow-sm text-center"
                    >
                      <span>{event.modalDetails.ctaText || "Learn More on LinkedIn"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}

                  {event.modalDetails?.officialEventUrl && (
                    <a
                      href={event.modalDetails.officialEventUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-sans inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card text-foreground px-5 py-2.5 text-xs sm:text-sm font-semibold hover:border-azure/50 hover:text-azure transition-colors w-full text-center"
                    >
                      <span>
                        {event.modalDetails.officialEventCtaText || "Official Event Listing"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {event.recordingUrl && (
                    <a
                      href={event.recordingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-sans inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity w-full shadow-sm text-center"
                    >
                      <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Watch on YouTube</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: Event Header, Recording Player, Overview, Panelists & Themes */}
              <div className="space-y-6 min-w-0">
                <DialogHeader className="text-left space-y-2.5 p-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${
                        effectiveStatus === "Upcoming"
                          ? "bg-azure/10 text-azure border-azure/30"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {effectiveStatus === "Upcoming" && (
                        <span className="h-1.5 w-1.5 rounded-full bg-azure animate-pulse" />
                      )}
                      {effectiveStatus}
                    </span>

                    {event.category && (
                      <span className="font-sans inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-secondary text-foreground/85 border border-border/70">
                        {event.category}
                      </span>
                    )}

                    {event.platform && (
                      <span className="font-sans inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-azure/10 text-azure border border-azure/20">
                        {event.attendanceMode === "in-person" ? (
                          <MapPin className="h-3 w-3 text-azure shrink-0" aria-hidden="true" />
                        ) : (
                          <Video className="h-3 w-3 text-azure shrink-0" aria-hidden="true" />
                        )}
                        {event.platform}
                      </span>
                    )}
                  </div>

                  <DialogTitle className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug pr-6">
                    {event.modalDetails?.fullTitle || event.title}
                  </DialogTitle>

                  {event.modalDetails?.officialEventName &&
                    event.modalDetails.officialEventName !==
                      (event.modalDetails?.fullTitle || event.title) && (
                      <p className="font-sans text-xs sm:text-sm font-medium text-muted-foreground">
                        Official Event: {event.modalDetails.officialEventName}
                      </p>
                    )}

                  <DialogDescription className="font-sans text-xs sm:text-sm text-foreground/85 flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1">
                    <span className="inline-flex items-center gap-1.5 font-medium text-azure">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {event.modalDetails?.dateBadge || event.date}
                    </span>

                    {(event.modalDetails?.timeBadge || event.time) && (
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
                        {event.modalDetails?.timeBadge || event.time}
                      </span>
                    )}

                    {(event.modalDetails?.locationBadge || event.location || event.platform) && (
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        {event.attendanceMode === "in-person" ? (
                          <MapPin className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
                        ) : (
                          <Video className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
                        )}
                        {event.modalDetails?.locationBadge || event.location || event.platform}
                      </span>
                    )}

                    {(event.modalDetails?.organizationBadge || event.host) && (
                      <span className="text-muted-foreground">
                        Organizer:{" "}
                        <strong className="font-medium text-foreground">
                          {event.modalDetails?.organizationBadge || event.host}
                        </strong>
                      </span>
                    )}
                  </DialogDescription>
                </DialogHeader>

                {/* Click-to-load Session Recording Player (when available) */}
                {event.recordingVideoId && event.recordingUrl && (
                  <div className="space-y-3 pt-4 border-t border-border/60">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                        <PlayCircle className="h-4 w-4 text-azure" aria-hidden="true" />
                        <span>
                          {event.modalDetails?.recordingHeading || "Watch the Session Recording"}
                        </span>
                      </h4>
                      <a
                        href={event.recordingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-xs font-semibold text-azure hover:underline inline-flex items-center gap-1"
                      >
                        <span>Watch on YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    {event.modalDetails?.recordingIntro && (
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                        {event.modalDetails.recordingIntro}
                      </p>
                    )}

                    <div className="aspect-video w-full rounded-2xl overflow-hidden border border-border bg-navy-deep shadow-soft relative">
                      {isVideoLoaded ? (
                        <iframe
                          src={getYouTubeEmbedUrl(event.recordingVideoId)}
                          title={`${event.title} session recording`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsVideoLoaded(true)}
                          className="group relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-cream cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-inset"
                          aria-label={`Load and play recording for ${event.title}`}
                        >
                          <img
                            src={event.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full object-cover opacity-20 blur-[1px] scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/75 to-navy-deep/70" />
                          <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-azure text-cream shadow-lg ring-4 ring-cream/15 transition-transform duration-300 group-hover:scale-105">
                            <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                          <div className="relative z-10 space-y-1 max-w-md">
                            <span className="block font-sans text-sm sm:text-base font-semibold text-cream">
                              Load &amp; Watch Session Recording
                            </span>
                            <span className="block font-sans text-xs text-cream/75">
                              {event.title} · {event.date}
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Overview / Structured Narrative Sections */}
                {event.modalDetails?.overview && (
                  <div className="space-y-4 pt-4 border-t border-border/60">
                    {event.modalDetails.overview.sections ? (
                      <div className="space-y-4">
                        {event.modalDetails.overview.sections.map((section) => (
                          <div key={section.heading} className="space-y-2">
                            <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                              {section.heading}
                            </h4>
                            {section.paragraphs.map((paragraph, pIdx) => (
                              <p
                                key={pIdx}
                                className="font-sans text-sm text-foreground/90 font-normal leading-relaxed"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                          Overview
                        </h4>
                        {event.modalDetails.overview.leadText && (
                          <p className="font-sans text-sm text-foreground/90 font-normal leading-relaxed">
                            {event.modalDetails.overview.leadText}
                          </p>
                        )}
                        {event.modalDetails.overview.highlightQuestion && (
                          <div className="p-3.5 rounded-xl border-l-2 border-l-azure bg-azure/5 border border-azure/15">
                            <p className="font-sans text-sm font-semibold italic text-foreground">
                              &ldquo;{event.modalDetails.overview.highlightQuestion}&rdquo;
                            </p>
                          </div>
                        )}
                        {event.modalDetails.overview.paragraphs?.map((paragraph, idx) => (
                          <p
                            key={idx}
                            className="font-sans text-sm text-muted-foreground font-normal leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Panelists */}
                {event.modalDetails?.panelists && event.modalDetails.panelists.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-border/60">
                    <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                      Panelists
                    </h4>
                    <ul className="space-y-2.5">
                      {event.modalDetails.panelists.map((panelist, idx) => (
                        <li
                          key={idx}
                          className="font-sans text-xs sm:text-sm flex items-start gap-2"
                        >
                          <span className="text-azure shrink-0 mt-1">•</span>
                          <div>
                            <strong className="font-semibold text-foreground">
                              {panelist.name}
                            </strong>
                            <span className="text-muted-foreground font-normal">
                              {" "}
                              — {panelist.role}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Themes */}
                {event.modalDetails?.keyThemes && event.modalDetails.keyThemes.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-border/60">
                    <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                      Key Themes
                    </h4>
                    <p className="font-sans text-xs sm:text-sm font-medium text-foreground/90 leading-relaxed">
                      {event.modalDetails.keyThemes.join(" · ")}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Event Photo Gallery (2-column responsive, Lightbox-enabled) */}
            {gallery.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-border/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-sans text-sm sm:text-base font-semibold tracking-tight text-foreground flex items-center gap-2">
                    <Images className="h-4 w-4 text-azure" aria-hidden="true" />
                    <span>{event.modalDetails?.galleryHeading || "Event Highlights"}</span>
                  </h4>
                  <span className="font-sans text-xs text-muted-foreground">
                    Click any photograph to view full size ({gallery.length} photos)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gallery.map((photo, idx) => {
                    const isPortrait = photo.orientation === "portrait";
                    return (
                      <figure
                        key={photo.id}
                        className="group rounded-2xl border border-border/80 bg-card overflow-hidden flex flex-col shadow-2xs"
                      >
                        <button
                          ref={(node) => {
                            triggerRefs.current[idx] = node;
                          }}
                          type="button"
                          onClick={() => openLightbox(idx)}
                          aria-label={`Open full-size view of photo ${idx + 1} of ${gallery.length}: ${photo.alt}`}
                          className={`relative aspect-[4/3] w-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset ${
                            isPortrait ? "bg-secondary/50" : "bg-secondary/25"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                              isPortrait ? "object-contain p-1.5" : "object-cover object-center"
                            }`}
                          />
                          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-navy-deep/85 text-cream px-2.5 py-1 text-[11px] font-medium opacity-90 group-hover:opacity-100 transition-opacity shadow-xs">
                            <Expand className="h-3 w-3" aria-hidden="true" />
                            <span>View</span>
                          </span>
                        </button>
                        {photo.caption && (
                          <figcaption className="font-sans px-4 py-2.5 text-xs text-muted-foreground leading-relaxed border-t border-border/50">
                            {photo.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Featured Publications Showcase (All 4 books, reusing centralized data & platform links) */}
            {featuredBooks.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-border/70">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="space-y-1 max-w-2xl">
                    <h4 className="font-sans text-sm sm:text-base font-semibold tracking-tight text-foreground flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-azure" aria-hidden="true" />
                      <span>
                        {event.modalDetails?.featuredPublicationsHeading || "Featured Publications"}
                      </span>
                    </h4>
                    {event.modalDetails?.featuredPublicationsIntro && (
                      <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {event.modalDetails.featuredPublicationsIntro}
                      </p>
                    )}
                  </div>

                  <Link
                    to="/alpna"
                    onClick={onClose}
                    className="font-sans text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 text-navy hover:text-azure transition-colors shrink-0"
                  >
                    <span>Explore All Publications</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                  {featuredBooks.map((book) => {
                    const fullTitle = getFullBookTitle(book);
                    const seriesLabel =
                      book.seriesSlug === "saving-animal"
                        ? `${book.series} · Novel`
                        : `${book.series} · Book ${book.seriesNumber}`;

                    return (
                      <div
                        key={book.id}
                        className="group flex flex-col p-4 rounded-2xl bg-card border border-border/80 shadow-2xs hover:border-azure/40 transition-colors h-full"
                      >
                        <div className="w-24 mx-auto h-[144px] flex items-center justify-center shrink-0">
                          <Link
                            to="/books/$slug"
                            params={{ slug: book.slug }}
                            onClick={onClose}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="block w-full rounded-lg overflow-hidden shadow-soft border border-border/70 bg-background"
                          >
                            <img
                              src={book.coverImage}
                              alt={book.coverAlt ?? `${fullTitle} official book cover`}
                              loading="lazy"
                              className="block w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </Link>
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col text-center mt-3.5">
                          <div className="font-sans text-[10px] font-semibold uppercase tracking-wider text-azure mb-1">
                            {seriesLabel}
                          </div>

                          <h5 className="font-display text-sm font-semibold tracking-tight text-foreground leading-snug">
                            <Link
                              to="/books/$slug"
                              params={{ slug: book.slug }}
                              onClick={onClose}
                              className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {book.title}
                            </Link>
                          </h5>

                          {book.officialSubtitle && (
                            <p className="mt-0.5 font-sans text-[11px] font-medium text-foreground/75 leading-snug">
                              {book.officialSubtitle}
                            </p>
                          )}

                          <p className="font-sans mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                            {book.shortDescription}
                          </p>

                          <div className="pt-3.5 mt-auto space-y-3">
                            <div className="flex justify-center">
                              <Link
                                to="/books/$slug"
                                params={{ slug: book.slug }}
                                onClick={onClose}
                                aria-label={`View ${fullTitle}`}
                                className="group/btn font-sans inline-flex items-center gap-1.5 rounded-full gradient-hero text-cream px-4 py-2 text-xs font-semibold hover:opacity-95 transition-opacity shadow-xs"
                              >
                                <span>View Book</span>
                                <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              </Link>
                            </div>

                            <div className="pt-2.5 border-t border-border/60">
                              <BookPlatformLinks
                                bookTitle={fullTitle}
                                amazonUrl={book.amazonUrl}
                                amazonPaperbackUrl={book.amazonPaperbackUrl}
                                amazonHardcoverUrl={book.amazonHardcoverUrl}
                                books2ReadUrl={book.books2ReadUrl}
                                spotifyUrl={book.spotifyUrl}
                                align="center"
                                compact
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mobile/Fallback Bottom External Action Links */}
            {(event.modalDetails?.linkedInUrl ||
              event.modalDetails?.officialEventUrl ||
              event.recordingUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60 md:hidden">
                {event.modalDetails?.linkedInUrl && (
                  <a
                    href={event.modalDetails.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group font-sans inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm w-full sm:w-auto"
                    aria-label={`${event.modalDetails.ctaText || "Learn More on LinkedIn"} (opens in a new tab)`}
                  >
                    <span>{event.modalDetails.ctaText || "Learn More on LinkedIn"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                {event.modalDetails?.officialEventUrl && (
                  <a
                    href={event.modalDetails.officialEventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card text-foreground px-5 py-2.5 text-xs sm:text-sm font-semibold hover:border-azure/50 hover:text-azure transition-colors w-full sm:w-auto"
                  >
                    <span>
                      {event.modalDetails.officialEventCtaText || "Official Event Listing"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {event.recordingUrl && (
                  <a
                    href={event.recordingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group font-sans inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm w-full sm:w-auto"
                  >
                    <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Lightbox for Event Highlights gallery */}
        <EventGalleryLightbox
          gallery={gallery}
          activeIndex={lightboxIndex}
          eventTitle={event?.modalDetails?.fullTitle || event?.title || "Event Highlights"}
          onSelectIndex={setLightboxIndex}
          onClose={closeLightbox}
          returnFocusRef={lastFocusedTriggerRef}
        />
      </DialogContent>
    </Dialog>
  );
}
