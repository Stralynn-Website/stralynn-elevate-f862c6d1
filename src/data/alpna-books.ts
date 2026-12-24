import superintelligenceCodeCover from "../assets/books/the-superintelligence-code.jpg";
import superintelligenceReckoningCover from "../assets/books/the-superintelligence-reckoning.jpg";
import superintelligenceSentinelCover from "../assets/books/the-superintelligence-sentinel.jpg";
import kindnessRebellionCover from "../assets/books/the-kindness-rebellion.jpg";
import slushatelArtwork from "../assets/books/slushatel.webp";

export type BookSeriesSlug = "superintelligence" | "saving-animal" | "standalone";
export type BookArtworkPresentation = "cover" | "promotional";

export interface BookTheme {
  title: string;
  description: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  officialSubtitle?: string;
  author: string;
  series?: string;
  seriesSlug: BookSeriesSlug;
  seriesNumber?: number;
  seriesLabel?: string;
  seriesFocus?: string;
  publicationCategory: "Nonfiction" | "Fiction" | "Novel";
  notableDistinction?: string;
  genres?: string[];
  editorialTagline?: string;
  coverImage: string;
  coverAlt?: string;
  coverWidth?: number;
  coverHeight?: number;
  artworkPresentation?: BookArtworkPresentation;
  artworkLabel?: string;
  artworkCaption?: string;
  shortDescription: string;
  description: string;
  aboutParagraphs: string[];
  keyThemes: BookTheme[];
  intendedAudience: string;
  publicationDateLabel: string;
  publicationDate: string;
  publicationDateIso?: string;
  ebookReleaseDate?: string;
  ebookReleaseDateIso?: string;
  ebookFormat?: string;
  publisher: string;
  language: string;
  paperbackPages?: number;
  paperbackIsbn13?: string;
  ebookIsbn13?: string;
  subject: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl?: string;
  link?: string;
  amazonUrl?: string;
  amazonPaperbackUrl?: string;
  amazonHardcoverUrl?: string;
  books2ReadUrl?: string;
  spotifyUrl?: string;
  researchSources: string[];
}

export const ALPNA_BOOKS: Book[] = [
  {
    id: "the-superintelligence-code",
    slug: "the-superintelligence-code",
    title: "The Superintelligence Code",
    author: "Alpna Jain Doshi",
    series: "The Superintelligence",
    seriesSlug: "superintelligence",
    seriesNumber: 1,
    seriesLabel: "Build",
    seriesFocus: "Enterprise AI transformation.",
    publicationCategory: "Nonfiction",
    editorialTagline: "Turning AI Ambition into Enterprise Impact",
    coverImage: superintelligenceCodeCover,
    shortDescription:
      "A practical leadership guide to moving artificial intelligence beyond experimentation and into sustainable, enterprise-wide transformation.",
    description: `Every decade anoints a technology as the final revolution. Client-server, the internet, mobile, cloud. Now it is artificial intelligence, and the pattern is repeating: inflated expectations, scattered pilots, and a graveyard of programs that never reached production.

Alpna J. Doshi has lived through all five waves from three different chairs: as Group CIO of Royal Philips, running technology at global scale in regulated healthcare; as an Operating Partner at Thoma Bravo, where her own capital was at risk across SaaS portfolio companies; and as Founder, Chair and CEO of Stralynn, the AI and cybersecurity company she built. She has watched transformations die for every reason except the technology. They die on org charts, incentives, and culture.

The Superintelligence Code is the book she wishes she had been handed twenty years ago. Part I cracks why transformations fail. Part II gives you the code itself: start with the business problem, build the unsexy data foundation, cross the chasm from pilot to production, govern AI you can defend, and rewire teams and incentives so the organization pulls the change forward. Part III takes you into the boardroom, where AI has become a governance question directors can no longer delegate.`,
    aboutParagraphs: [
      "Drawing on her experience in global technology leadership, private equity and entrepreneurship, Alpna Jain Doshi examines why ambitious digital transformations frequently fall short.",
      "The book presents a business-first approach to AI adoption, emphasizing reliable data foundations, production readiness, organizational alignment and responsible governance.",
      "It connects enterprise technology strategy with executive accountability, helping leaders translate AI investments into meaningful organizational outcomes.",
    ],
    keyThemes: [
      {
        title: "Enterprise AI Strategy",
        description:
          "Align artificial intelligence initiatives with business priorities and organizational objectives.",
      },
      {
        title: "From Pilot to Production",
        description:
          "Explore the challenges of moving AI experimentation into sustainable operational use.",
      },
      {
        title: "Data Foundations",
        description:
          "Understand the importance of dependable data infrastructure and organizational readiness.",
      },
      {
        title: "Organizational Transformation",
        description:
          "Examine how culture, incentives and leadership influence technology adoption.",
      },
      {
        title: "AI Governance",
        description:
          "Connect responsible AI implementation with executive accountability and board oversight.",
      },
    ],
    intendedAudience:
      "CEOs, CIOs, board directors, technology executives and digital transformation leaders.",
    publicationDateLabel: "Publication",
    publicationDate: "October 2026",
    publisher: "Alpna J Doshi",
    language: "English",
    paperbackPages: 134,
    paperbackIsbn13: "9798237831849",
    subject: "Enterprise AI, digital transformation and technology leadership",
    seoTitle: "The Superintelligence Code by Alpna Jain Doshi | Stralynn",
    seoDescription:
      "Explore The Superintelligence Code by Alpna Jain Doshi, a practical leadership guide to enterprise AI transformation, production readiness and responsible governance.",
    link: "https://books2read.com/u/bOQPRJ",
    amazonUrl: "https://www.amazon.com/dp/B0HLVC5PLG",
    books2ReadUrl: "https://books2read.com/u/bOQPRJ",
    spotifyUrl: "https://open.spotify.com/show/2hdtMKVucUCXvfr2wEstRy",
    researchSources: [
      "https://www.abebooks.com/products/isbn/9798237831849",
      "https://www.thriftbooks.com/w/the-superintelligence-code_alpna-j-doshi/60770827/",
    ],
  },
  {
    id: "the-superintelligence-reckoning",
    slug: "the-superintelligence-reckoning",
    title: "The Superintelligence Reckoning",
    officialSubtitle: "The Human Edge",
    author: "Alpna Jain Doshi",
    series: "The Superintelligence",
    seriesSlug: "superintelligence",
    seriesNumber: 2,
    seriesLabel: "Reckon",
    seriesFocus: "Human judgment and societal transformation.",
    publicationCategory: "Nonfiction",
    editorialTagline: "Preserving Human Judgment in an AI-Driven World",
    coverImage: superintelligenceReckoningCover,
    shortDescription:
      "An exploration of how artificial intelligence is reshaping work, economic power and institutions, and why human judgment remains essential to navigating that transformation.",
    description: `**From the author of The Superintelligence Code**

The reckoning has begun. This is the continuation every leader was waiting for.

In *The Superintelligence Code*, Alpna Jain Doshi gave leaders the playbook for AI transformation. Now she goes further, into the world that transformation created.

A new earth is getting formed: new economies, new institutions, new work, new power. This book is your map of it: what is being built, what is being destroyed, and where you stand.

The dawn on the cover is this book's vision made visible: a visionary new earth rising out of the wave, shaped by human hands, human judgment, and human hope.

We are living through the greatest upheaval in human history. Artificial intelligence is devouring jobs, minting multibillion-dollar fortunes overnight, rebuilding medicine and education, and redrawing the map of global power. And it is only getting started.

The world's research firms and global institutions are racing to describe this wave. *The Superintelligence Reckoning* does what none of them do: it gives you the operating manual. Tested chapter by chapter against the latest industry research, its thinking runs ahead, with twenty-two chapters beyond the consensus and seven in territory no report has entered. Its frameworks, from the Sentinel Layer to the Human Apex organization, point the way. And woven through it all is *The Meridian File*, a fictional drama of a company whose agents begin signing their own work, and the humans who must answer for it. The frameworks give you the tools; the story gives you the stakes.

This is the essential guide to surviving, and thriving, in the new world: the devastating downside no one can afford to ignore, the extraordinary upside for those who act now, and the human edge, the one advantage no machine can ever take from you.

Written for the leaders who govern, for companies, boards, and governments, and for every individual whose work, family, and future the wave will touch, this book tells you what is happening, what is coming, and exactly what to do about it.

**The future is still ours to choose.**

Inside you will discover:
- Which jobs the wave takes first, and which ones endure.
- How the new economy is being built, and who holds the power in it.
- What every company, board, and government must become.
- The human edge: what no machine can replicate.
- The United Nations Superintelligence Human Edge Council: humanity governing superintelligence together.`,
    aboutParagraphs: [
      "Building on the enterprise transformation principles introduced in the first book, The Superintelligence Reckoning examines the broader consequences of increasingly capable AI systems.",
      "Doshi explores the changing nature of employment, emerging economic structures, institutional responsibilities and the importance of human agency. The book introduces concepts including the Sentinel Layer and the Human Apex organization.",
      "Through strategic frameworks and a fictional narrative called The Meridian File, it connects the challenges of AI governance with the human decisions that shape organizational and societal outcomes.",
    ],
    keyThemes: [
      {
        title: "The Future of Work",
        description:
          "Explore how artificial intelligence is changing employment, professional responsibilities and workforce capabilities.",
      },
      {
        title: "Economic Transformation",
        description:
          "Examine emerging economic structures and changing distributions of institutional power.",
      },
      {
        title: "The Human Edge",
        description:
          "Consider the enduring importance of human judgment, values and accountability.",
      },
      {
        title: "AI Governance",
        description:
          "Understand the responsibilities of organizations, boards and public institutions in an increasingly AI-driven world.",
      },
      {
        title: "Human-Centered Organizations",
        description:
          "Explore organizational approaches that preserve meaningful human agency alongside intelligent systems.",
      },
      {
        title: "International Cooperation",
        description:
          "Consider the role of collective governance in addressing the broader societal implications of superintelligence.",
      },
    ],
    intendedAudience:
      "Business executives, board directors, policymakers, technology professionals and individuals navigating an AI-driven future.",
    publicationDateLabel: "Publication Date",
    publicationDate: "October 22, 2026",
    publisher: "Alpna Jain Doshi",
    language: "English",
    paperbackPages: 482,
    paperbackIsbn13: "9798237414486",
    ebookIsbn13: "9798237752311",
    subject: "Artificial intelligence, future of work, leadership and governance",
    seoTitle: "The Superintelligence Reckoning: The Human Edge | Stralynn",
    seoDescription:
      "Discover The Superintelligence Reckoning: The Human Edge by Alpna Jain Doshi, exploring AI, the future of work, human judgment and responsible leadership.",
    link: "https://www.amazon.com/dp/B0HNY9397W",
    amazonUrl: "https://www.amazon.com/dp/B0HNY9397W",
    books2ReadUrl: "https://books2read.com/u/boLxnV",
    spotifyUrl: "https://open.spotify.com/show/5sqHXqoQfcrXyqji7HrfVp",
    researchSources: [
      "https://www.abebooks.com/9798237414486/Superintelligence-Reckoning-Human-Edge-Doshi/plp",
      "https://www.kobo.com/ph/en/ebook/the-superintelligence-reckoning-the-human-edge",
      "https://www.indigo.ca/products/the-superintelligence-reckoning-the-human-edge",
    ],
  },
  {
    id: "the-superintelligence-sentinel",
    slug: "the-superintelligence-sentinel",
    title: "The Superintelligence Sentinel",
    officialSubtitle: "Cyber Defense, a Double-Edged Sword",
    author: "Alpna Jain Doshi",
    series: "The Superintelligence",
    seriesSlug: "superintelligence",
    seriesNumber: 3,
    seriesLabel: "Defend",
    seriesFocus: "Cybersecurity and enterprise resilience.",
    publicationCategory: "Nonfiction",
    editorialTagline: "Securing the Enterprise in the Age of Superintelligence",
    coverImage: superintelligenceSentinelCover,
    shortDescription:
      "A strategic guide to cybersecurity, enterprise resilience and board-level oversight in an era of AI-enabled threats.",
    description: `From the author of The Superintelligence Code and The Superintelligence Reckoning: The Human Edge. Build. Reckon. Defend. The trilogy completes.

In The Superintelligence Code, Alpna Jain Doshi wrote about building: bringing superintelligence into the enterprise with ambition and with craft. In The Superintelligence Reckoning: The Human Edge, she wrote about reckoning: the judgment, the values, and the human capacities that no system can supply on our behalf.

In this third book, she writes about defending. The adversary has changed. In February 2025, the guardians of one of the largest stores of digital wealth in the world followed their process, checked the transaction, and approved it with their own hands, and in doing so handed roughly one and a half billion dollars to attackers who had compromised the interface in front of them. The fortress was not breached. It was handed over.

That is the world this book governs: attacks at machine pace, states behind the screen, synthetic insiders wearing trusted voices, AI agents that have become the attack surface itself, and suppliers whose compromise becomes your own.

Against it, Doshi builds the defense a board can actually oversee: the Sentinel Layer, identity as the perimeter, machine-speed defense with human judgment kept at the kill decision, the discipline of the first seventy-two hours, and the questions directors must ask in their own room, before the night their company is tested.

Woven through the factual chapters is the Meridian File, the fictional case of Kestrel Mutual Group, a company whose own trusted systems helped to cause its intrusion, and of the board that must answer for it. The story carries the feeling. The facts carry the weight.

Written for directors, executives, and security leaders, The Superintelligence Sentinel is a boardroom and enterprise governance lighthouse for cyber defense in the age of superintelligence.`,
    aboutParagraphs: [
      "Completing the Superintelligence trilogy, The Superintelligence Sentinel turns its attention to protecting organizations as artificial intelligence transforms both cyber threats and defensive capabilities.",
      "Doshi examines risks involving trusted digital identities, autonomous agents, compromised suppliers and AI-enabled deception. The book emphasizes identity-centered security, rapid defensive responses and meaningful human oversight of critical decisions.",
      "Through a combination of cybersecurity governance frameworks and a fictional corporate incident involving Kestrel Mutual Group, it encourages executives and directors to prepare for emerging threats before organizational resilience is put to the test.",
    ],
    keyThemes: [
      {
        title: "AI-Enabled Cyber Threats",
        description:
          "Examine how artificial intelligence is changing the speed, complexity and nature of cybersecurity risks.",
      },
      {
        title: "Identity and Digital Trust",
        description:
          "Understand the importance of protecting trusted identities, interfaces and organizational systems.",
      },
      {
        title: "Autonomous Agents and Enterprise Risk",
        description:
          "Explore the security implications of increasingly autonomous intelligent systems.",
      },
      {
        title: "Supply-Chain Cybersecurity",
        description:
          "Consider how third-party vulnerabilities can affect enterprise-wide security.",
      },
      {
        title: "Incident Response and Resilience",
        description:
          "Examine the importance of organizational preparedness, coordinated response and human oversight.",
      },
      {
        title: "Board-Level Cybersecurity Governance",
        description:
          "Connect cybersecurity strategy with executive responsibility and effective board oversight.",
      },
    ],
    intendedAudience:
      "Board directors, CEOs, CISOs, CIOs, cybersecurity professionals and enterprise risk leaders.",
    publicationDateLabel: "Paperback Publication",
    publicationDate: "November 2026",
    ebookReleaseDate: "November 13, 2026",
    publisher: "Alpna J Doshi",
    language: "English",
    paperbackPages: 386,
    paperbackIsbn13: "9798237104882",
    ebookIsbn13: "9798237494730",
    subject: "Cybersecurity, AI risk, enterprise resilience and board governance",
    seoTitle: "The Superintelligence Sentinel: Cyber Defense | Stralynn",
    seoDescription:
      "Explore The Superintelligence Sentinel by Alpna Jain Doshi, a strategic guide to AI-era cybersecurity, enterprise resilience and board-level cyber governance.",
    link: "https://www.amazon.com/dp/B0HRMQ4SJ1",
    amazonUrl: "https://www.amazon.com/dp/B0HRMQ4SJ1",
    books2ReadUrl: "https://books2read.com/u/neZeRB",
    spotifyUrl: "https://open.spotify.com/show/23CPbE9uOsn1p74a1tEmk6",
    researchSources: [
      "https://www.abebooks.co.uk/products/isbn/9798237104882",
      "https://www.thriftbooks.com/w/the-superintelligence-sentinel-cyber-defense-a-double-edged-sword_alpna-jain-doshi/61060406/",
      "https://books.rakuten.co.jp/rk/378c3f6fcd32313a8cf461298c6a1e5a/",
    ],
  },
  {
    id: "the-kindness-rebellion",
    slug: "the-kindness-rebellion",
    title: "The Kindness Rebellion",
    officialSubtitle: "Someone, Not Something",
    author: "Alpna Jain Doshi",
    series: "Saving Animal",
    seriesSlug: "saving-animal",
    seriesNumber: 1,
    seriesLabel: "Book 1",
    seriesFocus: "Compassion, courage, and animal welfare.",
    publicationCategory: "Fiction",
    notableDistinction: "Alpna Jain Doshi's first novel",
    genres: ["Children's fiction", "Animals", "Mystery", "Detective fiction", "Adventure"],
    editorialTagline: "An Adventure of Compassion, Courage and Change.",
    coverImage: kindnessRebellionCover,
    coverAlt: "The Kindness Rebellion: Someone, Not Something by Alpna Jain Doshi — book cover.",
    shortDescription:
      "An inspiring adventure about three young detectives whose determination to protect animals leads them on a journey of mystery, friendship and courageous acts of kindness.",
    description: `Linna, Aetha and Cella are members of the Jihi detective club, united by their determination to help animals in need. Their investigations begin with troubling discoveries close to home and lead them into a much wider adventure.

As they uncover clues, encounter vulnerable animals and confront difficult situations, the girls discover the importance of perseverance, teamwork and compassion. Their journey explores how ordinary individuals can challenge indifference and inspire meaningful change.

The Kindness Rebellion is a story of friendship, responsibility and hope, written for young readers and families who believe that kindness can make a difference.

It is Alpna Jain Doshi's first novel and the opening book in the Saving Animal series.`,
    aboutParagraphs: [
      "Linna, Aetha and Cella are members of the Jihi detective club, united by their determination to help animals in need. Their investigations begin with troubling discoveries close to home and lead them into a much wider adventure.",
      "As they uncover clues, encounter vulnerable animals and confront difficult situations, the girls discover the importance of perseverance, teamwork and compassion. Their journey explores how ordinary individuals can challenge indifference and inspire meaningful change.",
      "The Kindness Rebellion is a story of friendship, responsibility and hope, written for young readers and families who believe that kindness can make a difference.",
      "It is Alpna Jain Doshi's first novel and the opening book in the Saving Animal series.",
    ],
    keyThemes: [
      {
        title: "Compassion and Empathy",
        description:
          "Recognizing the needs of others and responding with kindness and understanding.",
      },
      {
        title: "Animal Welfare",
        description:
          "Encouraging awareness of animal well-being and the importance of treating animals with respect.",
      },
      {
        title: "Courage and Responsibility",
        description:
          "Exploring how young people can respond thoughtfully and courageously when confronted with difficult situations.",
      },
      {
        title: "Friendship and Teamwork",
        description: "Celebrating cooperation, trust and shared determination.",
      },
      {
        title: "Collective Action",
        description:
          "Illustrating how individual acts of compassion can contribute to broader change.",
      },
    ],
    intendedAudience:
      "Young readers who enjoy mystery and adventure, animal lovers, families, parents, educators and anyone interested in stories that celebrate compassion and kindness.",
    publicationDateLabel: "Paperback Publication",
    publicationDate: "November 2026",
    ebookReleaseDate: "November 23, 2026",
    publisher: "Alpna Jain Doshi",
    language: "English",
    paperbackPages: 204,
    paperbackIsbn13: "9798235755864",
    ebookIsbn13: "9798237021950",
    subject:
      "Children's fiction, animal welfare, mystery and detective stories, adventure, compassion and social awareness",
    seoTitle: "The Kindness Rebellion: Someone, Not Something | Stralynn",
    seoDescription:
      "Discover The Kindness Rebellion by Alpna Jain Doshi, an inspiring adventure for young readers exploring animal welfare, friendship, courage and the power of kindness.",
    // Internal bibliographic reference (not exposed publicly): Rakuten Kobo
    link: "https://www.amazon.com/dp/B0HSML6CKY",
    amazonPaperbackUrl: "https://www.amazon.com/dp/B0HSML6CKY",
    amazonHardcoverUrl: "https://www.amazon.com/dp/B0HSMS9XSN",
    spotifyUrl: "https://open.spotify.com/show/3aDdjgPPYa7hdYetD6em3r",
    researchSources: [
      "https://www.thriftbooks.com/w/the-kindness-rebellion-saving-animal_alpna-jain-doshi/61065794/",
      "https://www.michaelsbund.de/product/9798235755864-the-kindness-rebellion.html",
    ],
  },
  {
    id: "slushatel",
    slug: "slushatel",
    title: "SLUSHATEL",
    author: "Alpna Jain Doshi",
    seriesSlug: "standalone",
    publicationCategory: "Novel",
    genres: ["Espionage thriller", "Thriller"],
    editorialTagline: "A Classic Espionage Thriller of Hidden Signals and Global Stakes",
    coverImage: slushatelArtwork,
    coverAlt:
      "Promotional artwork featuring SLUSHATEL alongside Alpna Jain Doshi's other published books, including The Kindness Rebellion and The Superintelligence trilogy.",
    coverWidth: 1536,
    coverHeight: 864,
    artworkPresentation: "promotional",
    artworkLabel: "Featured Publication Artwork",
    artworkCaption:
      "Promotional artwork featuring SLUSHATEL alongside Alpna Jain Doshi's published works, including The Kindness Rebellion and The Superintelligence trilogy.",
    shortDescription:
      "An espionage thriller centered on a listening-post conspiracy spanning the deep ocean, the desert, and space, where hidden signals draw competing powers into a high-stakes race for the truth.",
    description: `In the tradition of classic espionage thrillers, SLUSHATEL centers on a sprawling listening-post conspiracy reaching across the deep ocean, the desert, and space.

As hidden signals, secret installations, and competing global powers converge, the search for the truth becomes a high-stakes race against unseen forces determined to keep it buried.`,
    aboutParagraphs: [
      "Written in the tradition of classic espionage thrillers, SLUSHATEL unfolds around a vast listening-post conspiracy that stretches from the deep ocean to the desert and out into space.",
      "Hidden signals and secret installations draw competing global powers onto a collision course, turning the pursuit of what lies beneath the noise into a high-stakes race against forces intent on keeping the truth buried.",
      "Marking a distinct turn into espionage fiction alongside Alpna Jain Doshi's broader body of work, the novel brings global intrigue and technological atmosphere to a taut, mystery-driven premise.",
    ],
    keyThemes: [
      {
        title: "Espionage & Secret Installations",
        description:
          "Inspired by classic espionage storytelling built around covert listening posts and closely guarded operations.",
      },
      {
        title: "Hidden Signals",
        description:
          "Explores the tension of tracing elusive transmissions and deciphering what concealed networks reveal.",
      },
      {
        title: "Global Arenas",
        description:
          "A conspiracy that reaches across three remote frontiers: the deep ocean, the desert, and space.",
      },
      {
        title: "Competing Powers & Truth",
        description:
          "Follows the high-stakes race to uncover the truth when powerful interests are determined to keep it buried.",
      },
    ],
    intendedAudience:
      "Readers of classic espionage thrillers, geopolitical suspense, and conspiracy fiction centered on intelligence networks and global intrigue.",
    publicationDateLabel: "eBook Release Date",
    publicationDate: "December 20, 2026",
    publicationDateIso: "2026-12-20",
    ebookReleaseDate: "December 20, 2026",
    ebookReleaseDateIso: "2026-12-20",
    ebookFormat: "eBook (EPUB3, DRM-free)",
    publisher: "Alpna J Doshi",
    language: "English",
    ebookIsbn13: "9798237828924",
    subject: "Espionage thriller, suspense, and conspiracy fiction",
    seoTitle: "SLUSHATEL by Alpna Jain Doshi | Stralynn",
    seoDescription:
      "Explore SLUSHATEL, an espionage thriller novel by Alpna Jain Doshi centered on a listening-post conspiracy spanning the deep ocean, the desert, and space.",
    link: "https://www.amazon.com/dp/9798155271451",
    amazonUrl: "https://www.amazon.com/dp/9798155271451",
    books2ReadUrl: "https://books2read.com/u/QZ2vpd",
    researchSources: [
      "https://books2read.com/u/QZ2vpd",
      "https://www.casadellibro.com/",
      "https://www.lafeltrinelli.it/",
      "https://www.fnac.com/",
      "https://www.ibs.it/",
    ],
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return ALPNA_BOOKS.find((book) => book.slug === slug || book.id === slug);
}

export function getBooksBySeries(seriesSlug: BookSeriesSlug): Book[] {
  return ALPNA_BOOKS.filter((book) => book.seriesSlug === seriesSlug);
}

export function getSuperintelligenceBooks(): Book[] {
  return getBooksBySeries("superintelligence");
}

export function getSavingAnimalBooks(): Book[] {
  return getBooksBySeries("saving-animal");
}

export function getStandaloneBooks(): Book[] {
  return getBooksBySeries("standalone");
}

/**
 * Explicit series-ordered collection for Alpna Doshi's complete portfolio:
 * the Superintelligence nonfiction trilogy, Saving Animal fiction, and standalone novels.
 */
export function getAuthorProfileBooks(): Book[] {
  return [...getSuperintelligenceBooks(), ...getSavingAnimalBooks(), ...getStandaloneBooks()];
}

/**
 * Returns only books belonging to the same series as `currentSlug`.
 * Standalone novels return an empty array so they are never grouped into a series.
 */
export function getRelatedBooks(currentSlug: string): Book[] {
  const current = getBookBySlug(currentSlug);
  if (!current || current.seriesSlug === "standalone") {
    return [];
  }
  return ALPNA_BOOKS.filter(
    (book) => book.seriesSlug === current.seriesSlug && book.slug !== current.slug,
  );
}

export function getFullBookTitle(book: Pick<Book, "title" | "officialSubtitle">): string {
  return book.officialSubtitle ? `${book.title}: ${book.officialSubtitle}` : book.title;
}
