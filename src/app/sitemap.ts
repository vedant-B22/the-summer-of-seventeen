import type { MetadataRoute } from "next";
import { BOOK_FACTS } from "@/lib/bookData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BOOK_FACTS.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
