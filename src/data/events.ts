import iiestFlyer from "../assets/events/iiest-alumni-alpna-doshi.jpg";
import nacdPoster from "../assets/events/nacd-nashville-board-technology-panel.jpg";

export type EventStatus = "upcoming" | "recent";

export interface EventPanelist {
  name: string;
  role: string;
}

export interface EventOverview {
  leadText?: string;
  highlightQuestion?: string;
  paragraphs?: string[];
}

export interface EventModalDetails {
  fullTitle?: string;
  dateBadge?: string;
  locationBadge?: string;
  organizationBadge?: string;
  overview?: EventOverview;
  panelists?: EventPanelist[];
  keyThemes?: string[];
  linkedInUrl?: string;
  ctaText?: string;
}

export interface EventItem {
  id: string;
  status: EventStatus;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  thumbnailFit?: "cover" | "contain";
  thumbnailBg?: string;
  speaker?: string;
  speakerTitle?: string;
  host?: string;
  date: string;
  time?: string;
  platform?: string;
  description?: string;
  eventLink?: string;
  cta?: string;
  hasModal?: boolean;
  modalDetails?: EventModalDetails;
}

export const EVENTS: EventItem[] = [
  {
    id: "iiest-shibpur-alumni-networking",
    status: "upcoming",
    title: "IIEST Shibpur Alumni Networking Program",
    subtitle: "An Interactive Session with Alpna Doshi",
    image: iiestFlyer,
    imageAlt:
      "IIEST Shibpur Alumni Networking Program flyer featuring guest speaker Alpna Doshi, Chairwoman & Founder CEO of Stralynn Consulting Services",
    speaker: "Alpna Doshi",
    speakerTitle: "Chairwoman & Founder CEO, Stralynn Consulting Services",
    host: "IIEST Leadership SIG — A GAABESU Initiative",
    date: "December 5",
    time: "8:00 PM IST / 9:30 AM EST",
    platform: "Google Meet",
    description:
      "Join Alpna Doshi for an interactive leadership and networking session hosted by the IIEST Leadership SIG, discussing enterprise transformation, AI leadership, and industry trends.",
    eventLink: "https://meet.google.com/usx-vrfc-feb",
    cta: "Join Event",
    hasModal: false,
  },
  {
    id: "nacd-nashville-board-technology-panel",
    status: "recent",
    title: "NACD Nashville Executive Program",
    subtitle: "Does Your Board Composition Match the Criticality of Technology to Your Business?",
    image: nacdPoster,
    imageAlt:
      "NACD Nashville Executive Program panel poster featuring Alpna J. Doshi on board composition and the criticality of technology",
    thumbnailFit: "contain",
    thumbnailBg: "#1a446a",
    host: "NACD Nashville",
    date: "November 3, 2026",
    platform: "Virtual",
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
