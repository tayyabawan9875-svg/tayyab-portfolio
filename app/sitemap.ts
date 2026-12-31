import type { MetadataRoute } from "next";
import { getColumns } from "@/lib/opinions";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getColumns();
  return [
    ...["", "/about", "/opinion", "/archive", "/contact-us"].map((path) => ({
      url: `${siteUrl}${path}`,
    })),
    ...articles.map((item) => ({ url: `${siteUrl}${item.href}`, lastModified: item.updatedAt })),
  ];
}
