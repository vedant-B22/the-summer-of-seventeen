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
  title: `${BOOK_FACTS.title} — A Novel by ${BOOK_FACTS.author}`,
  description: `Some summers change everything. A coming-of-age / Young Adult novel by ${BOOK_FACTS.author}. Paperback, ${BOOK_FACTS.pages} pages, MRP ${BOOK_FACTS.mrp} (ISBN-13: ${BOOK_FACTS.isbn13}).`,
  keywords: [
    "The Summer of Seventeen",
    "The Summer of '17",
    "Vedant Baviskar",
    "coming-of-age novel",
    "Young Adult",
    BOOK_FACTS.isbn13,
    BOOK_FACTS.isbn10,
  ],
  authors: [{ name: BOOK_FACTS.author }],
  openGraph: {
    title: `${BOOK_FACTS.title} — ${BOOK_FACTS.author}`,
    description:
      "Some summers change everything. A coming-of-age novel by Vedant Baviskar.",
    type: "book",
    isbn: BOOK_FACTS.isbn13,
    url: BOOK_FACTS.siteUrl,
    images: [
      {
        url: BOOK_FACTS.coverImageUrl,
        width: 1172,
        height: 1821,
        alt: "The Summer of Seventeen book cover — an open wooden door in a golden wheat field at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BOOK_FACTS.title} — ${BOOK_FACTS.author}`,
    description: "Some summers change everything.",
    images: [BOOK_FACTS.coverImageUrl],
  },
  verification: {
    google: "U694B0YDK8nyyLc6jDKrOFhlrLWIn6OdgDfZMxwO_Xc",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: BOOK_FACTS.title,
    author: {
      "@type": "Person",
      name: BOOK_FACTS.author,
    },
    bookFormat: "https://schema.org/Paperback",
    inLanguage: "en",
    numberOfPages: BOOK_FACTS.pages,
    isbn: BOOK_FACTS.isbn13,
    genre: BOOK_FACTS.genre,
    url: BOOK_FACTS.siteUrl,
    image: BOOK_FACTS.coverImageUrl,
    offers: {
      "@type": "Offer",
      price: BOOK_FACTS.mrpNumber,
      priceCurrency: BOOK_FACTS.currency,
      availability: "https://schema.org/InStock",
      url: "https://www.amazon.in/SUMMER-SEVENTEEN-VEDANT-BAVISKAR/dp/9334640227",
    },
    description:
      "The Summer of Seventeen is a coming-of-age / Young Adult novel by Vedant Baviskar.",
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
