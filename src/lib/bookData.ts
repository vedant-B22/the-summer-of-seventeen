export const BOOK_FACTS = {
  title: "The Summer of Seventeen",
  author: "Vedant Baviskar",
  genre: "Coming-of-age / Young Adult",
  language: "English",
  format: "Paperback",
  pages: 110,
  isbn13: "9789334640229",
  isbn10: "9334640227",
  mrp: "₹299",
  mrpNumber: "299",
  currency: "INR",
  email: "vedantbaviskar0@gmail.com",
  website: "https://vesastudios.site",
  websiteLabel: "vesastudios.site",
  instagram: "https://instagram.com/this.is_vedant_12",
  instagramHandle: "@this.is_vedant_12",
  linkedin: "https://linkedin.com/in/vedant-baviskar",
  linkedinLabel: "linkedin.com/in/vedant-baviskar",
  siteUrl: "https://the-summer-of-seventeen.vercel.app",
  coverImageUrl: "https://the-summer-of-seventeen.vercel.app/cover-front.jpg",
  ogImageUrl: "https://the-summer-of-seventeen.vercel.app/og-logo.jpg",
  kindleAsin: "B0HKG3VVRN",
  kindleUrl: "https://www.amazon.in/dp/B0HKG3VVRN",
} as const;

export interface StoreLink {
  id: "amazon" | "flipkart" | "namyasetu";
  name: string;
  subtitle: string;
  url: string;
}

export const STORE_LINKS: StoreLink[] = [
  {
    id: "amazon",
    name: "Amazon India",
    subtitle: "Paperback · MRP ₹299",
    url: "https://www.amazon.in/SUMMER-SEVENTEEN-VEDANT-BAVISKAR/dp/9334640227",
  },
  {
    id: "flipkart",
    name: "Flipkart",
    subtitle: "Paperback · MRP ₹299",
    url: "https://www.flipkart.com/the-summer-of-seventeen/p/itm45181f8632bf0?pid=9789334640229",
  },
  {
    id: "namyasetu",
    name: "Namya Setu",
    subtitle: "Paperback · MRP ₹299",
    url: "https://namyasetu.com/nbl/p/the-summer-of-seventeen/9789334640229",
  },
];

export const GOODREADS_URL =
  "https://www.goodreads.com/book/show/259356141-the-summer-of-seventeen";

export const TRACKING_STORAGE_KEY = "tsos_store_clicks_v1";

export function recordStoreClick(storeId: string): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(TRACKING_STORAGE_KEY);
    const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
    counts[storeId] = (counts[storeId] ?? 0) + 1;
    window.localStorage.setItem(TRACKING_STORAGE_KEY, JSON.stringify(counts));
    window.dispatchEvent(
      new CustomEvent("tsos:store-click", {
        detail: { storeId, count: counts[storeId] },
      })
    );
    return counts;
  } catch {
    return {};
  }
}
