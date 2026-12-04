import { useState } from "react";
import { ArrowUpRight, Calendar, Clock, Video, Users, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { EVENTS, type EventItem } from "../../data/events";

export function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  return (
    <section className="py-20 md:py-28 bg-background border-b border-border">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-14">
          <Reveal>
            <div>
              <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-3.5">
                <Calendar className="h-3.5 w-3.5 text-azure" />
                Events & Engagements
              </div>
              <h2 className="font-sans text-3xl md:text-4xl lg:text-[42px] font-semibold tracking-tight text-foreground leading-[1.15]">
                Upcoming &{" "}
                <span className="font-editorial italic font-normal text-azure">Recent Events</span>
              </h2>
              <p className="font-sans mt-3 text-base md:text-lg text-muted-foreground max-w-2xl font-normal leading-relaxed">
                Interactive sessions, keynote addresses, and leadership forums featuring Alpna
                Doshi.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Responsive Grid matching Books banner scale (2 cards side-by-side on desktop) */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {EVENTS.map((event) => {
            const isContain = event.thumbnailFit === "contain";
            const imgClassName = isContain
              ? "h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105";

            return (
              <StaggerItem key={event.id} className="h-full">
                <div className="group flex flex-col sm:flex-row md:flex-col lg:flex-row items-center sm:items-start md:items-center lg:items-start gap-6 lg:gap-8 p-6 sm:p-7 md:p-7 lg:p-7 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 h-full">
                  {/* Event Flyer (~4:5 Aspect Ratio matching flyer asset) */}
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
                          isContain ? "h-full w-full object-contain" : "h-full w-full object-cover"
                        }
                        loading="lazy"
                      />
                    )}
                  </div>

                  {/* Compact Event Information */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch text-center sm:text-left md:text-center lg:text-left">
                    <div>
                      {/* Status Badge & Platform */}
                      <div className="flex flex-wrap items-center justify-center sm:justify-start md:justify-center lg:justify-start gap-2 mb-2">
                        {event.status === "upcoming" ? (
                          <span className="font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-azure/10 text-azure border border-azure/30">
                            <span className="h-1.5 w-1.5 rounded-full bg-azure animate-pulse" />
                            Upcoming
                          </span>
                        ) : (
                          <span className="font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
                            Recent
                          </span>
                        )}
                        {event.platform && (
                          <span className="font-sans inline-flex items-center gap-1 text-xs text-muted-foreground font-medium">
                            <Video className="h-3 w-3 text-azure" />
                            {event.platform}
                          </span>
                        )}
                      </div>

                      {/* Event Title */}
                      <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                        {event.hasModal ? (
                          <button
                            type="button"
                            onClick={() => setSelectedEvent(event)}
                            aria-haspopup="dialog"
                            className="hover:text-azure transition-colors text-left cursor-pointer focus:outline-none"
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

                      {/* Subtitle / Session Topic */}
                      {event.subtitle && (
                        <p className="font-editorial italic text-base sm:text-[17px] text-azure font-normal mt-1 leading-snug">
                          {event.subtitle}
                        </p>
                      )}

                      {/* Date, Time & Host details */}
                      <div className="font-sans mt-3.5 space-y-1.5 text-xs text-muted-foreground">
                        <div className="flex items-center justify-center sm:justify-start md:justify-center lg:justify-start gap-1.5 font-medium text-foreground">
                          <Calendar className="h-3.5 w-3.5 text-azure shrink-0" />
                          <span>{event.date}</span>
                          {event.time && (
                            <>
                              <span className="text-border">·</span>
                              <Clock className="h-3.5 w-3.5 text-azure shrink-0" />
                              <span>{event.time}</span>
                            </>
                          )}
                        </div>
                        {event.host && (
                          <p className="line-clamp-1 font-normal">Hosted by {event.host}</p>
                        )}
                      </div>
                    </div>

                    {/* Compact CTA Button matching Books banner */}
                    <div className="pt-5 mt-auto flex justify-center sm:justify-start md:justify-center lg:justify-start">
                      {event.hasModal ? (
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          aria-haspopup="dialog"
                          aria-label={`View details for ${event.title}`}
                          className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm cursor-pointer"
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
                            className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm"
                            aria-label={`${event.cta || "Join Event"} — ${event.title} (opens in a new tab)`}
                          >
                            <span>{event.cta || "Join Event"}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      {/* Detailed Event Modal Dialog */}
      <Dialog
        open={selectedEvent !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      >
        <DialogContent className="max-w-lg md:max-w-3xl lg:max-w-4xl max-h-[90vh] overflow-y-auto sm:rounded-2xl p-6 sm:p-8 bg-background border-border">
          {selectedEvent && (
            <div className="grid gap-6 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] md:gap-8 items-start">
              {/* LEFT COLUMN: Full Uncropped Poster + Desktop CTA */}
              <div className="flex flex-col items-center md:items-start gap-4">
                <div className="w-full rounded-2xl overflow-hidden border border-border shadow-soft bg-secondary/10 flex items-center justify-center p-1.5 sm:p-2">
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.imageAlt}
                    className="w-full h-auto max-h-[500px] object-contain rounded-xl"
                  />
                </div>

                {/* Desktop Left Button */}
                {selectedEvent.modalDetails?.linkedInUrl && (
                  <a
                    href={selectedEvent.modalDetails.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-5 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity w-full shadow-sm text-center font-sans"
                  >
                    <span>{selectedEvent.modalDetails.ctaText || "Learn More on LinkedIn"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>

              {/* RIGHT COLUMN: Event Information */}
              <div className="space-y-6">
                {/* Header */}
                <DialogHeader className="text-left space-y-2 p-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
                      {selectedEvent.status === "upcoming" ? "Upcoming" : "Recent"}
                    </span>
                    {selectedEvent.platform && (
                      <span className="font-sans inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-azure/10 text-azure border border-azure/20">
                        <Video className="h-3 w-3 text-azure" />
                        {selectedEvent.platform}
                      </span>
                    )}
                  </div>

                  <DialogTitle className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug">
                    {selectedEvent.modalDetails?.fullTitle || selectedEvent.title}
                  </DialogTitle>

                  <DialogDescription className="font-sans text-xs sm:text-sm font-medium text-azure flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span>{selectedEvent.date}</span>
                    <span className="text-border">|</span>
                    <span>{selectedEvent.platform || "Virtual"}</span>
                    <span className="text-border">|</span>
                    <span>{selectedEvent.host || "NACD Nashville"}</span>
                  </DialogDescription>
                </DialogHeader>

                {/* Overview */}
                {selectedEvent.modalDetails?.overview && (
                  <div className="space-y-3 pt-1 border-t border-border/60">
                    <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                      Overview
                    </h4>
                    {selectedEvent.modalDetails.overview.leadText && (
                      <p className="font-sans text-sm text-foreground/90 font-normal leading-relaxed">
                        {selectedEvent.modalDetails.overview.leadText}
                      </p>
                    )}
                    {selectedEvent.modalDetails.overview.highlightQuestion && (
                      <div className="p-3.5 rounded-xl border-l-2 border-l-azure bg-azure/5 border border-azure/15">
                        <p className="font-sans text-sm font-semibold italic text-foreground">
                          "{selectedEvent.modalDetails.overview.highlightQuestion}"
                        </p>
                      </div>
                    )}
                    {selectedEvent.modalDetails.overview.paragraphs?.map((p, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-sm text-muted-foreground font-normal leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {/* Panelists */}
                {selectedEvent.modalDetails?.panelists &&
                  selectedEvent.modalDetails.panelists.length > 0 && (
                    <div className="space-y-3 pt-3 border-t border-border/60">
                      <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-azure" />
                        Panelists
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedEvent.modalDetails.panelists.map((panelist, idx) => (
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
                {selectedEvent.modalDetails?.keyThemes &&
                  selectedEvent.modalDetails.keyThemes.length > 0 && (
                    <div className="space-y-2.5 pt-3 border-t border-border/60">
                      <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-azure" />
                        Key Themes
                      </h4>
                      <p className="font-sans text-xs sm:text-sm font-medium text-foreground/90 leading-relaxed">
                        {selectedEvent.modalDetails.keyThemes.join(" · ")}
                      </p>
                    </div>
                  )}

                {/* Bottom CTA Button */}
                {selectedEvent.modalDetails?.linkedInUrl && (
                  <div className="pt-4 border-t border-border/60">
                    <a
                      href={selectedEvent.modalDetails.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-sans inline-flex items-center justify-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm w-full sm:w-auto"
                      aria-label={`${selectedEvent.modalDetails.ctaText || "Learn More on LinkedIn"} (opens in a new tab)`}
                    >
                      <span>{selectedEvent.modalDetails.ctaText || "Learn More on LinkedIn"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
