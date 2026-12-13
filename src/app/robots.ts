import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://thesummerofseventeen.vercel.app/sitemap.svg".replace(
      "sitemap.svg",
      "sitemap.xml"
    ),
  };
}
