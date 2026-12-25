import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download } from "@/components/flacdeck/download";
import styles from "@/components/flacdeck/flacdeck.module.css";
import { Homebrew } from "@/components/flacdeck/homebrew";
import gallerySmall from "@/components/flacdeck/pictures/gallery-1180.webp";
import galleryLarge from "@/components/flacdeck/pictures/gallery-2360.webp";
import studioSmall from "@/components/flacdeck/pictures/studio-1180.webp";
import studioLarge from "@/components/flacdeck/pictures/studio-2360.webp";
import { Shot } from "@/components/flacdeck/shot";
import { Stage } from "@/components/flacdeck/stage";
import { Section } from "@/components/ui/section";
import { profile, site } from "@/lib/content";
import { features, flacdeck, install, looks, questions, release, story } from "@/lib/flacdeck";
import headshot from "@/public/headshot.webp";

export const metadata: Metadata = {
  title: flacdeck.title,
  description: flacdeck.description,
  applicationName: flacdeck.name,
  alternates: { canonical: flacdeck.url },
  openGraph: {
    type: "website",
    url: flacdeck.url,
    siteName: profile.name,
    title: flacdeck.title,
    description: flacdeck.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: flacdeck.title, description: flacdeck.description },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: flacdeck.name,
  alternateName: "Flac Deck",
  description: flacdeck.description,
  url: flacdeck.url,
  image: `${flacdeck.url}opengraph-image.jpg`,
  applicationCategory: "MultimediaApplication",
  applicationSubCategory: "Music player",
  operatingSystem: "macOS 14 or later",
  softwareVersion: release.version,
  downloadUrl: release.url,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  license: "https://opensource.org/license/mit",
  author: { "@type": "Person", name: profile.name, url: site.url },
  sameAs: [flacdeck.links.repo],
};

const links = [
  { label: "Source code on GitHub", href: flacdeck.links.repo },
  { label: "What's new", href: flacdeck.links.changelog },
  { label: "All versions", href: flacdeck.links.releases },
  { label: "Report a problem", href: flacdeck.links.issues },
  { label: "Support FlacDeck", href: flacdeck.links.sponsor },
];

export default function FlacDeckPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, "\\u003c") }}
      />
      <a href="#install" className="btn btn-filled fixed top-3 left-3 z-50 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <main>
        <Stage />

        <div className={`${styles.themed} mx-auto w-full max-w-6xl px-4 sm:px-8`}>
          <p className="mt-6 max-w-3xl text-[15px] leading-6 text-muted-foreground">
            Real pictures of FlacDeck, only the songs are made up. To get this in the app, go to Settings, Appearance and
            set Glass color to “From the playing song” and Accent to “From the cover”.
          </p>

          <Section id="install" title={install.title} intro={install.intro}>
            <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
              {install.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4 md:block">
                  <span className={styles.number} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="md:mt-5">
                    <h3 className="type-title text-[1.375rem]">{step.title}</h3>
                    <p className="mt-2 leading-7 text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-9 max-w-2xl leading-7">{install.after}</p>
            <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{install.homebrew}</p>
            <Homebrew className="mt-3" />
          </Section>

          <Section id="looks" title={looks.title} intro={looks.intro}>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
              <figure>
                <div className={styles.framed}>
                  <Shot
                    small={gallerySmall}
                    large={galleryLarge}
                    alt="The Gallery look: the player and Up Next in a panel on the left, a big cover in the middle, lyrics on the right."
                    sizes="(min-width: 64rem) 33rem, 100vw"
                  />
                </div>
                <figcaption className="mt-5 leading-7 text-muted-foreground">
                  <span className="font-semibold text-foreground">Gallery</span> has the player on the left and big covers
                  next to it.
                </figcaption>
              </figure>
              <figure>
                <div className={styles.framed}>
                  <Shot
                    small={studioSmall}
                    large={studioLarge}
                    alt="The Studio look: lyrics in the middle, the cover, the controls and Up Next in a panel on the right."
                    sizes="(min-width: 64rem) 33rem, 100vw"
                  />
                </div>
                <figcaption className="mt-5 leading-7 text-muted-foreground">
                  <span className="font-semibold text-foreground">Studio</span> keeps the player and Up Next on the right,
                  on every page.
                </figcaption>
              </figure>
            </div>
          </Section>

          <Section id="features" title={features.title}>
            <dl className="grid gap-x-14 md:grid-cols-2">
              {features.items.map((item) => (
                <div key={item.title} className="border-t border-border py-6">
                  <dt className="type-title text-[1.1875rem]">{item.title}</dt>
                  <dd className="mt-2 leading-7 text-muted-foreground">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <section aria-labelledby="story-title" className="rounded-panel bg-surface p-7 sm:p-12 lg:p-16">
            <h2 id="story-title" className="type-headline text-[clamp(2rem,4.2vw,2.875rem)]">
              {story.title}
            </h2>
            <p className="mt-6 max-w-4xl text-xl leading-9 sm:text-2xl sm:leading-10">{story.text}</p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-3 font-semibold underline-offset-4 hover:underline"
            >
              <Image src={headshot} alt="" className="h-11 w-11 rounded-full object-cover" />
              {profile.name}
            </Link>
          </section>

          <section
            id="questions"
            aria-labelledby="questions-title"
            className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-14"
          >
            <h2 id="questions-title" className="type-headline text-[clamp(2rem,4.2vw,2.875rem)]">
              {questions.title}
            </h2>
            <div>
              {questions.items.map((question) => (
                <div key={question.title} className="border-t border-border py-6">
                  <h3 className="type-title text-[1.1875rem]">{question.title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">
                    {question.text}{" "}
                    {question.link && (
                      <a href={question.link.href} target="_blank" rel="noopener noreferrer" className="text-link">
                        {question.link.label}
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-8 border-t border-border py-12 sm:flex-row sm:items-start sm:justify-between">
            <Download />
            <ul className="grid gap-3 sm:text-right">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link font-semibold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <Link href="/">{new URL(site.url).host}</Link>
        </div>
      </footer>
    </>
  );
}
