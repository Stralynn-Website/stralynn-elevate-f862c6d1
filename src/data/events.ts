import iiestFlyer from "../assets/events/iiest-alumni-alpna-doshi.jpg";
import nacdPoster from "../assets/events/nacd-nashville-board-technology-panel.jpg";
import nmsdcBooks01 from "../assets/events/nmsdc/nmsdc-books-01.jpg";
import nmsdcBooks02 from "../assets/events/nmsdc/nmsdc-books-02.jpg";
import nmsdcBooks03 from "../assets/events/nmsdc/nmsdc-books-03.jpg";
import nmsdcBooksDisplay from "../assets/events/nmsdc/nmsdc-books-display.jpg";
import nmsdcCoverPage from "../assets/events/nmsdc/nmsdc-cover-page.jpg";

export type EventStatus = "Upcoming" | "Completed";
export type EventAttendanceMode = "virtual" | "in-person";

export interface EventPanelist {
  name: string;
  role: string;
}

export interface EventOverviewSection {
  heading: string;
  paragraphs: string[];
}

export interface EventOverview {
  leadText?: string;
  highlightQuestion?: string;
  paragraphs?: string[];
  sections?: EventOverviewSection[];
  highlightQuote?: {
    text: string;
    attribution: string;
  };
}

export interface EventGalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  orientation: "landscape" | "portrait";
}

export interface EventModalDetails {
  fullTitle?: string;
  officialEventName?: string;
  dateBadge?: string;
  timeBadge?: string;
  locationBadge?: string;
  organizationBadge?: string;
  coverRepresentativeNote?: string;
  overview?: EventOverview;
  galleryHeading?: string;
  gallery?: EventGalleryImage[];
  featuredBookIds?: string[];
  featuredPublicationsHeading?: string;
  featuredPublicationsIntro?: string;
  recordingHeading?: string;
  recordingIntro?: string;
  panelists?: EventPanelist[];
  keyThemes?: string[];
  linkedInUrl?: string;
  ctaText?: string;
  officialEventUrl?: string;
  officialEventCtaText?: string;
}

export interface EventItem {
  id: string;
  slug: string;
  status: EventStatus;
  title: string;
  officialEventName?: string;
  subtitle?: string;
  category?: string;
  image: string;
  imageAlt: string;
  thumbnailFit?: "cover" | "contain";
  thumbnailBg?: string;
  attendanceMode?: EventAttendanceMode;
  speaker?: string;
  speakerTitle?: string;
  host?: string;
  date: string;
  time?: string;
  timezone?: string;
  startDateTime: string;
  endDateTime?: string;
  location?: string;
  platform?: string;
  description?: string;
  eventLink?: string;
  recordingUrl?: string;
  recordingVideoId?: string;
  cta?: string;
  hasModal?: boolean;
  modalDetails?: EventModalDetails;
}

export const EVENTS: EventItem[] = [
  {
    id: "nmsdc-tristate-holiday-party-2026",
    slug: "nmsdc-tristate-holiday-party-2026",
    status: "Completed",
    title: "NMSDC TriState Holiday Party — Books & Thought Leadership",
    officialEventName: "2026 TriState Business Council Holiday Party",
    subtitle: "Business Networking, Community Reflections & Literary Showcase",
    category: "Networking & Book Promotions",
    image: nmsdcCoverPage,
    imageAlt:
      "2026 TriState Business Council Holiday Party official banner featuring the TriState Business Council logo and festive gold Holiday Party typography.",
    thumbnailFit: "contain",
    thumbnailBg: "#f6efe2",
    attendanceMode: "in-person",
    speaker: "Alpna J. Doshi",
    speakerTitle: "Chairwoman & Founder CEO, Stralynn Consulting Services",
    host: "TriState Business Council (formerly TSMSDC)",
    date: "December 11, 2026",
    time: "4:00 PM – 7:00 PM CST",
    timezone: "America/Chicago",
    startDateTime: "2026-12-11T16:00:00-06:00",
    endDateTime: "2026-12-11T19:00:00-06:00",
    location: "Plaza 1 Lobby, 220 Athens Way, Nashville, Tennessee, USA",
    platform: "Nashville, TN",
    description:
      "An evening of business networking, festive conversations and literary engagement at the NMSDC TriState Holiday Party, featuring Alpna J. Doshi's Superintelligence trilogy and The Kindness Rebellion.",
    cta: "View Event",
    hasModal: true,
    modalDetails: {
      fullTitle: "NMSDC TriState Holiday Party — Books & Thought Leadership",
      officialEventName: "2026 TriState Business Council Holiday Party",
      dateBadge: "December 11, 2026",
      timeBadge: "4:00 PM – 7:00 PM CST",
      locationBadge: "Plaza 1 Lobby, 220 Athens Way, Nashville, Tennessee, USA",
      organizationBadge: "TriState Business Council (formerly TSMSDC)",
      overview: {
        sections: [
          {
            heading: "About the Event",
            paragraphs: [
              "The 2026 TriState Business Council Holiday Party brought together members, business leaders and community partners in Nashville for an evening of holiday hospitality, networking and shared reflections on the year ahead.",
              "Representing Stralynn Consulting Services, Founder and CEO Alpna J. Doshi joined fellow entrepreneurs and corporate leaders to exchange perspectives on technology, leadership and meaningful community connection.",
            ],
          },
          {
            heading: "Books, Conversations and Connections",
            paragraphs: [
              "Alongside holiday networking, the evening highlighted Alpna J. Doshi's growing body of writing — sparking conversations with attendees on artificial intelligence, enterprise transformation, digital resilience and storytelling beyond technology.",
            ],
          },
          {
            heading: "From Enterprise Leadership to Compassion",
            paragraphs: [
              "From The Superintelligence trilogy on enterprise AI, societal transformation and cyber resilience to The Kindness Rebellion celebrating empathy and animal welfare, the discussions reflected how purposeful leadership connects innovation with human values.",
            ],
          },
        ],
      },
      galleryHeading: "Event Highlights",
      gallery: [
        {
          id: "nmsdc-books-display",
          src: nmsdcBooksDisplay,
          alt: "Two attendees presenting the book display featuring The Superintelligence Code and The Superintelligence Reckoning at the NMSDC TriState Holiday Party.",
          caption:
            "Celebrating community connections and book conversations at the Nashville holiday gathering.",
          orientation: "landscape",
        },
        {
          id: "nmsdc-books-01",
          src: nmsdcBooks01,
          alt: "Alpna J. Doshi alongside an attendee holding The Superintelligence Code and The Superintelligence Reckoning at the book table.",
          caption:
            "Sharing The Superintelligence Code and The Superintelligence Reckoning with fellow leaders.",
          orientation: "portrait",
        },
        {
          id: "nmsdc-books-02",
          src: nmsdcBooks02,
          alt: "Holiday party attendee holding The Superintelligence Code beside Alpna J. Doshi at the book display.",
          caption:
            "Thought-provoking holiday discussions on enterprise AI leadership and transformation.",
          orientation: "portrait",
        },
        {
          id: "nmsdc-books-03",
          src: nmsdcBooks03,
          alt: "Alpna J. Doshi smiling with attendees holding The Superintelligence Code at the NMSDC TriState Holiday Party.",
          caption:
            "Meaningful conversations connecting business leaders, families and new readers.",
          orientation: "landscape",
        },
      ],
      featuredPublicationsHeading: "Featured Publications",
      featuredPublicationsIntro:
        "Explore Alpna J. Doshi's books highlighted around the event — spanning enterprise AI transformation, cyber resilience and compassionate storytelling.",
      featuredBookIds: [
        "the-superintelligence-code",
        "the-superintelligence-reckoning",
        "the-superintelligence-sentinel",
        "the-kindness-rebellion",
      ],
      keyThemes: [
        "Business Networking",
        "AI Transformation",
        "Thought Leadership",
        "Community Connection",
        "Books & Literature",
      ],
      linkedInUrl: "https://lnkd.in/p/d5wy2Eyd",
      ctaText: "View Post on LinkedIn",
      officialEventUrl:
        "https://www.eventbrite.com/e/2026-tristate-business-council-holiday-party-tickets-2003629583019",
      officialEventCtaText: "Official Event Listing",
    },
  },
  {
    id: "iiest-shibpur-alumni-networking",
    slug: "iiest-shibpur-alumni-networking",
    status: "Completed",
    title: "IIEST Shibpur Alumni Networking Program",
    subtitle: "An Interactive Session with Alpna Doshi",
    category: "Alumni & Leadership Forum",
    image: iiestFlyer,
    imageAlt:
      "IIEST Shibpur Alumni Networking Program flyer featuring guest speaker Alpna Doshi, Chairwoman & Founder CEO of Stralynn Consulting Services",
    attendanceMode: "virtual",
    speaker: "Alpna Doshi",
    speakerTitle: "Chairwoman & Founder CEO, Stralynn Consulting Services",
    host: "IIEST Leadership SIG — A GAABESU Initiative",
    date: "December 5, 2026",
    time: "8:00 PM IST / 9:30 AM EST",
    timezone: "America/New_York",
    startDateTime: "2026-12-05T09:30:00-05:00",
    endDateTime: "2026-12-05T10:30:00-05:00",
    platform: "Virtual Session",
    description:
      "Alpna Doshi joined IIEST Shibpur alumni for a live leadership and networking session hosted by the IIEST Leadership SIG, exploring enterprise transformation, AI leadership and industry trends. Watch the full session recording.",
    recordingUrl: "https://youtu.be/q__UH85cWZE",
    recordingVideoId: "q__UH85cWZE",
    cta: "View Event",
    hasModal: true,
    modalDetails: {
      fullTitle: "IIEST Shibpur Alumni Networking Program: An Interactive Session with Alpna Doshi",
      dateBadge: "December 5, 2026",
      timeBadge: "8:00 PM IST / 9:30 AM EST",
      locationBadge: "Virtual Session",
      organizationBadge: "IIEST Leadership SIG — A GAABESU Initiative",
      recordingHeading: "Watch the Session Recording",
      recordingIntro:
        "This session has concluded. Watch the recorded conversation with Alpna Doshi hosted by the IIEST Leadership SIG — A GAABESU Initiative.",
      overview: {
        leadText:
          "Chairwoman & Founder CEO of Stralynn Consulting Services Alpna Doshi joined members of the IIEST Shibpur alumni community for an interactive leadership dialogue organized by the IIEST Leadership SIG — A GAABESU Initiative.",
        paragraphs: [
          "The conversation examined enterprise technology transformation, practical AI leadership, organizational execution and reflections across global technology leadership roles.",
          "Thank you to the organizers at IIEST Leadership SIG and GAABESU for hosting an engaging dialogue with the alumni network.",
        ],
      },
      keyThemes: [
        "Enterprise Transformation",
        "AI Leadership",
        "Industry Trends",
        "Alumni Community",
      ],
    },
  },
  {
    id: "nacd-nashville-board-technology-panel",
    slug: "nacd-nashville-board-technology-panel",
    status: "Completed",
    title: "NACD Nashville Executive Program",
    subtitle: "Does Your Board Composition Match the Criticality of Technology to Your Business?",
    category: "Board Governance Panel",
    image: nacdPoster,
    imageAlt:
      "NACD Nashville Executive Program panel poster featuring Alpna J. Doshi on board composition and the criticality of technology",
    thumbnailFit: "contain",
    thumbnailBg: "#1a446a",
    attendanceMode: "virtual",
    host: "NACD Nashville",
    date: "November 3, 2026",
    timezone: "America/Chicago",
    startDateTime: "2026-11-03T12:00:00-06:00",
    endDateTime: "2026-11-03T13:00:00-06:00",
    platform: "Virtual",
    description:
      "Alpna J. Doshi, NACD.DC joined an expert NACD Nashville executive panel examining AI governance, cybersecurity oversight and how boards align technology expertise with enterprise strategy.",
    cta: "View Event",
    eventLink: "https://www.linkedin.com/company/nacd-nashville/home/",
    hasModal: true,
    modalDetails: {
      fullTitle:
        "NACD Nashville Executive Program: Does Your Board Composition Match the Criticality of Technology to Your Business?",
      dateBadge: "November 3, 2026",
      locationBadge: "Virtual",
      organizationBadge: "NACD Nashville",
      overview: {
        leadText:
          "Stralynn Consulting Services Founder, Chairwoman & CEO Alpna J. Doshi, NACD.DC joined an expert panel hosted by NACD Nashville exploring a critical question for today's boards:",
        highlightQuestion:
          "Does your board's technology expertise match the role technology plays in your business?",
        paragraphs: [
          "As AI, cybersecurity, data, digital transformation—and increasingly quantum technology—become central to business strategy, growth, and enterprise risk, boards must ensure their composition and expertise keep pace.",
          "The discussion examined how boards can assess the criticality of technology to their organizations, evaluate existing board expertise, and address capability gaps through education, external advisors, board restructuring, or recruitment.",
        ],
      },
      panelists: [
        {
          name: "Alpna J. Doshi, NACD.DC",
          role: "Founder, Chairwoman & CEO, Stralynn Consulting Services, Inc.; former Fortune 500 Global CIO",
        },
        {
          name: "Aron A.",
          role: "Executive Chair, UKG; Operating Partner, Hellman & Friedman",
        },
        {
          name: "Terry Rappuhn",
          role: "Audit Committee Chair and former CFO",
        },
        {
          name: "Paul Connelly, NACD-DC",
          role: "Former CISO, HCA Healthcare and The White House; Moderator",
        },
      ],
      keyThemes: [
        "AI Governance",
        "Cybersecurity",
        "Technology Oversight",
        "Board Composition",
        "Digital Transformation",
        "Enterprise Risk",
      ],
      linkedInUrl: "https://www.linkedin.com/company/nacd-nashville/home/",
      ctaText: "Learn More on LinkedIn",
    },
  },
];

function parseEventTimestamp(value?: string): number {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Determines effective lifecycle status using explicit status and timezone-aware
 * completion timestamp (`endDateTime` fallback `startDateTime`).
 */
export function getEffectiveEventStatus(
  event: Pick<EventItem, "status" | "startDateTime" | "endDateTime">,
  referenceTimeMs: number = Date.now(),
): EventStatus {
  if (event.status === "Completed") {
    return "Completed";
  }

  const completionMs = parseEventTimestamp(event.endDateTime || event.startDateTime);
  if (completionMs > 0 && completionMs < referenceTimeMs) {
    return "Completed";
  }

  return "Upcoming";
}

/**
 * Dynamically orders events:
 * 1) Upcoming events first (nearest upcoming start time first)
 * 2) Completed events afterward (most recently concluded first)
 */
export function sortEvents(events: readonly EventItem[], referenceTimeMs?: number): EventItem[] {
  const effectiveNowMs = referenceTimeMs ?? Date.now();

  return [...events].sort((a, b) => {
    const aStatus = getEffectiveEventStatus(a, effectiveNowMs);
    const bStatus = getEffectiveEventStatus(b, effectiveNowMs);

    if (aStatus !== bStatus) {
      return aStatus === "Upcoming" ? -1 : 1;
    }

    if (aStatus === "Upcoming") {
      return parseEventTimestamp(a.startDateTime) - parseEventTimestamp(b.startDateTime);
    }

    const aCompletionMs = parseEventTimestamp(a.endDateTime || a.startDateTime);
    const bCompletionMs = parseEventTimestamp(b.endDateTime || b.startDateTime);
    return bCompletionMs - aCompletionMs;
  });
}

export function getSortedEvents(referenceTimeMs?: number): EventItem[] {
  return sortEvents(EVENTS, referenceTimeMs);
}

/**
 * Builds a privacy-enhanced YouTube embed URL without automatic playback unless requested.
 */
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0&modestbranding=1`;
}

/**
 * Returns the public YouTube high-quality preview thumbnail URL for click-to-load players.
 */
export function getYouTubePosterUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}
