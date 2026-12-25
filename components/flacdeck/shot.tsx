import type { StaticImageData } from "next/image";

/** A picture of FlacDeck's window in two sizes. next/image only gives one, since the site is exported unoptimized. */
export function Shot({
  small,
  large,
  alt,
  sizes,
  loading = "lazy",
  priority = "auto",
}: {
  small: StaticImageData;
  large: StaticImageData;
  alt: string;
  sizes: string;
  loading?: "eager" | "lazy";
  priority?: "high" | "low" | "auto";
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={small.src}
      srcSet={`${small.src} ${small.width}w, ${large.src} ${large.width}w`}
      sizes={sizes}
      width={small.width}
      height={small.height}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={priority}
      className="block h-auto w-full"
    />
  );
}
