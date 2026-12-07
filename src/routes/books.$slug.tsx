import { createFileRoute, notFound } from "@tanstack/react-router";
import { BookDetailView } from "../components/site/BookDetailView";
import { getBookBySlug, getFullBookTitle, type Book } from "../data/alpna-books";

const SITE_ORIGIN = "https://stralynn.com";

function toAbsoluteUrl(assetOrPath: string): string {
  if (/^https?:\/\//i.test(assetOrPath)) {
    return assetOrPath;
  }
  const normalizedPath = assetOrPath.startsWith("/") ? assetOrPath : `/${assetOrPath}`;
  return `${SITE_ORIGIN}${normalizedPath}`;
}

function buildBookJsonLd(book: Book): string {
  const canonicalUrl = `${SITE_ORIGIN}/books/${book.slug}`;
  const fullTitle = getFullBookTitle(book);
  const workExamples: Record<string, unknown>[] = [
    {
      "@type": "Book",
      bookFormat: "https://schema.org/Paperback",
      isbn: book.paperbackIsbn13,
      numberOfPages: book.paperbackPages,
      datePublished: book.publicationDate,
      inLanguage: book.language,
      publisher: {
        "@type": "Organization",
        name: book.publisher,
      },
      ...(book.amazonPaperbackUrl ? { sameAs: book.amazonPaperbackUrl } : {}),
    },
  ];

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
    if (book.ebookReleaseDate) {
      ebookExample.datePublished = book.ebookReleaseDate;
    }
    workExamples.push(ebookExample);
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Book",
    name: fullTitle,
    url: canonicalUrl,
    image: toAbsoluteUrl(book.coverImage),
    description: book.seoDescription,
    author: {
      "@type": "Person",
      name: book.author,
      url: `${SITE_ORIGIN}/alpna`,
    },
    publisher: {
      "@type": "Organization",
      name: book.publisher,
    },
    inLanguage: book.language,
    isbn: book.paperbackIsbn13,
    bookFormat: "https://schema.org/Paperback",
    numberOfPages: book.paperbackPages,
    ...(book.genres && book.genres.length > 0 ? { genre: book.genres } : {}),
    isPartOf: {
      "@type": "BookSeries",
      name: book.series,
      position: book.seriesNumber,
    },
    workExample: workExamples,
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

    const canonicalUrl = `${SITE_ORIGIN}/books/${book.slug}`;
    const ogImageUrl = toAbsoluteUrl(book.coverImage);

    return {
      meta: [
        { title: book.seoTitle },
        { name: "description", content: book.seoDescription },
        { property: "og:title", content: book.seoTitle },
        { property: "og:description", content: book.seoDescription },
        { property: "og:type", content: "book" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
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
