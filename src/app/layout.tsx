import type { Metadata } from "next";
import {
  Pinyon_Script,
  Cormorant_Garamond,
  EB_Garamond,
  Homemade_Apple,
  Poppins,
} from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/providers/SiteContext";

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

const ebGaramond = EB_Garamond({
  weight: ["400", "500", "600"],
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

const SITE_URL = "https://thesummerofseventeen.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Summer of '17 — The Summer of Seventeen by Vedant Baviskar",
  description:
    "Some summers change everything. A heartfelt coming-of-age novel by Vedant Baviskar. Pre-order now in paperback on Amazon KDP (ISBN-13: 979-8144760607).",
  keywords: [
    "The Summer of Seventeen",
    "The Summer of '17",
    "Vedant Baviskar",
    "coming-of-age novel",
    "979-8144760607",
  ],
  authors: [{ name: "Vedant Baviskar" }],
  openGraph: {
    title: "The Summer of '17 — Vedant Baviskar",
    description:
      "Some summers change everything. A coming-of-age novel by Vedant Baviskar.",
    type: "book",
    isbn: "979-8144760607",
    images: [
      {
        url: "/cover-front.jpg",
        width: 1172,
        height: 1821,
        alt: "The Summer of Seventeen book cover — an open wooden door in a golden wheat field at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Summer of '17 — Vedant Baviskar",
    description: "Some summers change everything.",
    images: ["/cover-front.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "The Summer of Seventeen",
    author: {
      "@type": "Person",
      name: "Vedant Baviskar",
    },
    bookFormat: "https://schema.org/Paperback",
    isbn: "979-8144760607",
    genre: "Coming-of-age fiction",
    publisher: {
      "@type": "Organization",
      name: "Amazon KDP (Self-Published)",
    },
    url: "https://www.amazon.in/dp/B0HKG3VVRN",
    image: "/cover-front.jpg",
    description:
      "The Summer of '17 is a heartfelt journey through the highs and lows of teenage life — from loneliness to love, from pain to happiness, from losing yourself to finally finding who you really are.",
  };

  return (
    <html
      lang="en"
      data-theme="golden"
      className={`${pinyonScript.variable} ${cormorant.variable} ${ebGaramond.variable} ${homemadeApple.variable} ${poppins.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased selection:bg-[#E8A24A]/30 selection:text-[#F3DFC0]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
