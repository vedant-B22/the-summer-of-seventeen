import type { MetadataRoute } from "next";
import { BOOK_FACTS } from "@/lib/bookData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BOOK_FACTS.siteUrl}/sitemap.xml`,
  };
}
