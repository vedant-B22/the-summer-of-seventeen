import type { Metadata } from "next";
import {
  Pinyon_Script,
  Cormorant_Garamond,
  Crimson_Text,
  Homemade_Apple,
  Poppins,
} from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/providers/SiteContext";
import { BOOK_FACTS } from "@/lib/bookData";

const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-sacramento",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const crimsonText = Crimson_Text({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

const homemadeApple = Homemade_Apple({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BOOK_FACTS.siteUrl),
  title: `${BOOK_FACTS.title} | ${BOOK_FACTS.author}`,
  description:
    "The Summer of Seventeen by Vedant Baviskar is a coming-of-age novel about being seventeen, friendship, and growing up. New Indian young adult fiction.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "The Summer of Seventeen",
    "The Summer of Seventeen book",
    "The Summer of Seventeen novel",
    "The Summer of Seventeen Vedant Baviskar",
    "Vedant Baviskar",
    "Vedant Baviskar author",
    "coming of age novel by Indian author",
    "books about being seventeen",
    "coming of age books for teenagers",
    "new Indian young adult fiction",
    "books about friendship and growing up",
    BOOK_FACTS.isbn13,
    BOOK_FACTS.kindleAsin,
  ],
  authors: [{ name: BOOK_FACTS.author, url: BOOK_FACTS.website }],
  creator: BOOK_FACTS.author,
  publisher: BOOK_FACTS.author,
  category: "Fiction",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: `${BOOK_FACTS.title} | ${BOOK_FACTS.author}`,
    description:
      "The Summer of Seventeen by Vedant Baviskar is a coming-of-age novel about being seventeen, friendship, and growing up. New Indian young adult fiction.",
    type: "book",
    isbn: BOOK_FACTS.isbn13,
    authors: [BOOK_FACTS.author],
    url: BOOK_FACTS.siteUrl,
    siteName: BOOK_FACTS.title,
    locale: "en_IN",
    images: [
      {
        url: BOOK_FACTS.ogImageUrl,
        width: 1200,
        height: 1200,
        alt: "The Summer of Seventeen by Vedant Baviskar — coming-of-age novel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BOOK_FACTS.title} | ${BOOK_FACTS.author}`,
    description:
      "A coming-of-age novel by Indian author Vedant Baviskar about being seventeen, friendship, and growing up.",
    images: [BOOK_FACTS.ogImageUrl],
  },
  other: {
    "article:tag":
      "The Summer of Seventeen, Vedant Baviskar, coming of age novel by Indian author, books about being seventeen, coming of age books for teenagers, new Indian young adult fiction, books about friendship and growing up",
  },
  verification: {
    google: "U694B0YDK8nyyLc6jDKrOFhlrLWIn6OdgDfZMxwO_Xc",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BOOK_FACTS.siteUrl}/#website`,
        url: BOOK_FACTS.siteUrl,
        name: BOOK_FACTS.title,
        description:
          "Official website for The Summer of Seventeen, a coming-of-age novel by Indian author Vedant Baviskar.",
        inLanguage: "en",
        publisher: {
          "@id": `${BOOK_FACTS.siteUrl}/#author`,
        },
      },
      {
        "@type": "Person",
        "@id": `${BOOK_FACTS.siteUrl}/#author`,
        name: BOOK_FACTS.author,
        url: BOOK_FACTS.website,
        sameAs: [
          BOOK_FACTS.website,
          BOOK_FACTS.instagram,
          BOOK_FACTS.linkedin,
        ],
      },
      {
        "@type": "Book",
        "@id": `${BOOK_FACTS.siteUrl}/#book`,
        name: BOOK_FACTS.title,
        author: {
          "@id": `${BOOK_FACTS.siteUrl}/#author`,
        },
        bookFormat: "https://schema.org/Paperback",
        inLanguage: "en",
        numberOfPages: BOOK_FACTS.pages,
        isbn: BOOK_FACTS.isbn13,
        genre: "Coming-of-age novel",
        keywords:
          "The Summer of Seventeen, Vedant Baviskar, coming of age novel by Indian author, books about being seventeen, coming of age books for teenagers, new Indian young adult fiction, books about friendship and growing up",
        url: BOOK_FACTS.siteUrl,
        image: BOOK_FACTS.ogImageUrl,
        sameAs: [
          "https://www.amazon.in/SUMMER-SEVENTEEN-VEDANT-BAVISKAR/dp/9334640227",
          BOOK_FACTS.kindleUrl,
          "https://www.goodreads.com/book/show/259356141-the-summer-of-seventeen",
        ],
        workExample: [
          {
            "@type": "Book",
            name: `${BOOK_FACTS.title} (Paperback)`,
            bookFormat: "https://schema.org/Paperback",
            isbn: BOOK_FACTS.isbn13,
            numberOfPages: BOOK_FACTS.pages,
            inLanguage: "en",
            url: "https://www.amazon.in/SUMMER-SEVENTEEN-VEDANT-BAVISKAR/dp/9334640227",
          },
          {
            "@type": "Book",
            name: `${BOOK_FACTS.title} (Kindle Edition)`,
            bookFormat: "https://schema.org/EBook",
            identifier: BOOK_FACTS.kindleAsin,
            inLanguage: "en",
            url: BOOK_FACTS.kindleUrl,
          },
        ],
        description:
          "The Summer of Seventeen by Vedant Baviskar is a coming-of-age novel about being seventeen, friendship, and growing up.",
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme="golden"
      className={`${pinyonScript.variable} ${cormorant.variable} ${crimsonText.variable} ${homemadeApple.variable} ${poppins.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased selection:bg-[#F2B134]/30 selection:text-[#F5EBDD]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
