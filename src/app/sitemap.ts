import type { MetadataRoute } from "next";
import { shop } from "@/data/shop";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: shop.url, images: [`${shop.url}${shop.photo}`] }];
}
