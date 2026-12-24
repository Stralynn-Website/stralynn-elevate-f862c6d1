import { createFileRoute, notFound } from "@tanstack/react-router";
import { BookDetailView } from "../components/site/BookDetailView";
import { getBookBySlug, getFullBookTitle, type Book } from "../data/alpna-books";

const SITE_ORIGIN = "https://stralynn.com";

function toAbsoluteUrl(assetOrPath: string, origin: string = SITE_ORIGIN): string {
  if (/^https?:\/\//i.test(assetOrPath)) {
    return assetOrPath;
  }
  const normalizedPath = assetOrPath.startsWith("/") ? assetOrPath : `/${assetOrPath}`;
  return `${origin}${normalizedPath}`;
}

function buildBookJsonLd(book: Book): string {
  const origin = book.canonicalUrl ? new URL(book.canonicalUrl).origin : SITE_ORIGIN;
  const canonicalUrl = book.canonicalUrl ?? `${SITE_ORIGIN}/books/${book.slug}`;
  const fullTitle = getFullBookTitle(book);
  const sameAs = [
    book.amazonUrl,
    book.amazonPaperbackUrl,
    book.amazonHardcoverUrl,
    book.books2ReadUrl,
    book.spotifyUrl,
  ].filter((url): url is string => Boolean(url));

  const workExamples: Record<string, unknown>[] = [];

  if (book.paperbackIsbn13 || book.paperbackPages) {
    const paperbackExample: Record<string, unknown> = {
      "@type": "Book",
      bookFormat: "https://schema.org/Paperback",
      datePublished: book.publicationDateIso ?? book.publicationDate,
      inLanguage: book.language,
      publisher: {
        "@type": "Organization",
        name: book.publisher,
      },
      ...(book.paperbackIsbn13 ? { isbn: book.paperbackIsbn13 } : {}),
      ...(book.paperbackPages ? { numberOfPages: book.paperbackPages } : {}),
      ...(book.amazonPaperbackUrl ? { sameAs: book.amazonPaperbackUrl } : {}),
    };
    workExamples.push(paperbackExample);
  }

  if (book.ebookIsbn13 || book.ebookReleaseDate) {
    const ebookExample: Record<string, unknown> = {
      "@type": "Book",
      bookFormat: "https://schema.org/EBook",
      inLanguage: book.language,
      publisher: {
        "@type": "Organization",
        name: book.publisher,
      },
    };
    if (book.ebookIsbn13) {
      ebookExample.isbn = book.ebookIsbn13;
    }
    if (book.ebookReleaseDateIso || book.ebookReleaseDate) {
      ebookExample.datePublished = book.ebookReleaseDateIso ?? book.ebookReleaseDate;
    }
    workExamples.push(ebookExample);
  }

  const bookNode: Record<string, unknown> = {
    "@type": "Book",
    name: fullTitle,
    url: canonicalUrl,
    image: toAbsoluteUrl(book.coverImage, origin),
    description: book.seoDescription,
    author: {
      "@type": "Person",
      name: book.author,
      url: `${origin}/alpna`,
    },
    publisher: {
      "@type": "Organization",
      name: book.publisher,
    },
    inLanguage: book.language,
    ...(book.paperbackIsbn13
      ? { isbn: book.paperbackIsbn13 }
      : book.ebookIsbn13
        ? { isbn: book.ebookIsbn13 }
        : {}),
    bookFormat: book.paperbackIsbn13 ? "https://schema.org/Paperback" : "https://schema.org/EBook",
    ...(book.paperbackPages ? { numberOfPages: book.paperbackPages } : {}),
    ...(book.publicationDateIso ? { datePublished: book.publicationDateIso } : {}),
    ...(book.genres && book.genres.length > 0 ? { genre: book.genres } : {}),
    ...(book.series && book.seriesNumber !== undefined
      ? {
          isPartOf: {
            "@type": "BookSeries",
            name: book.series,
            position: book.seriesNumber,
          },
        }
      : {}),
    ...(workExamples.length > 0 ? { workExample: workExamples } : {}),
    ...(book.seriesSlug === "standalone" && sameAs.length > 0 ? { sameAs } : {}),
  };

  if (book.seriesSlug === "standalone") {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        bookNode,
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Books",
              item: `${origin}/alpna#books`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: book.title,
              item: canonicalUrl,
            },
          ],
        },
      ],
    });
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    ...bookNode,
  });
}

export const Route = createFileRoute("/books/$slug")({
  loader: ({ params }) => {
    const book = getBookBySlug(params.slug);
    if (!book) {
      throw notFound();
    }
    return { book };
  },
  head: ({ loaderData, params }) => {
    const book = loaderData?.book ?? getBookBySlug(params.slug);
    if (!book) {
      return {
        meta: [{ title: "Book Not Found | Stralynn" }],
      };
    }

    const canonicalUrl = book.canonicalUrl ?? `${SITE_ORIGIN}/books/${book.slug}`;
    const origin = book.canonicalUrl ? new URL(book.canonicalUrl).origin : SITE_ORIGIN;
    const ogImageUrl = toAbsoluteUrl(book.coverImage, origin);

    return {
      meta: [
        { title: book.seoTitle },
        { name: "description", content: book.seoDescription },
        { property: "og:title", content: book.seoTitle },
        { property: "og:description", content: book.seoDescription },
        { property: "og:type", content: "book" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: book.seoTitle },
        { name: "twitter:description", content: book.seoDescription },
        { name: "twitter:image", content: ogImageUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: buildBookJsonLd(book),
        },
      ],
    };
  },
  component: BookDetailRoutePage,
});

function BookDetailRoutePage() {
  const { book } = Route.useLoaderData();
  return <BookDetailView book={book} />;
}
