import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: "https://heyarjun.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }]; }
