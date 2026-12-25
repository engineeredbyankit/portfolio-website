import type { Metadata, Viewport } from "next";
import { profile, site } from "@/lib/content";

/** Title, description, address and link preview of one page. The preview image comes from the page's own opengraph-image file, or from `image`. */
export function pageMetadata({
  title,
  description,
  path = "",
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "profile";
  image?: { url: string; alt: string };
}): Metadata {
  const url = `${site.url}${path}`;
  // Without `image` the key has to stay out, or Next ignores the page's own opengraph-image file.
  const images = image && { images: [{ ...image, width: 1200, height: 630 }] };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, url, siteName: profile.name, title, description, locale: "en_IN", ...images },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}

/** The colour of the browser's own bar on phones: the same as the top of the page, in light and dark. */
export function barColour(light: string, dark: string): Viewport {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: light },
      { media: "(prefers-color-scheme: dark)", color: dark },
    ],
  };
}
