import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { flacdeck } from "@/lib/flacdeck";

export const dynamic = "force-static";

/** The pages search engines should know about. A new page needs a line here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: flacdeck.url }];
}
