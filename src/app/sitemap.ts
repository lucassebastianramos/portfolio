import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: PROFILE.portfolioUrl }, { url: `${PROFILE.portfolioUrl}/cv` }];
}
