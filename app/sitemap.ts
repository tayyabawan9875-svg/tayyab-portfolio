import type { MetadataRoute } from "next";
import { columns } from "@/app/data/columns";
import { listOpinionAddresses } from "@/lib/opinions";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const opinions = await listOpinionAddresses();
  return [
    ...["", "/about", "/opinion", "/archive", "/contact-us"].map((path) => ({
      url: `${siteUrl}${path}`,
    })),
    ...opinions.map((item) => ({
      url: `${siteUrl}/opinion/${item.slug}`,
      lastModified: item.updated_at,
    })),
    ...columns.map((item) => ({ url: `${siteUrl}/archive/${item.slug}`, lastModified: item.date })),
  ];
}
