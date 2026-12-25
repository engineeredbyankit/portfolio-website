import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Services } from "@/components/home/services";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { background, profile, site } from "@/lib/content";
import { barColour, pageMetadata } from "@/lib/metadata";
import { person } from "@/lib/person";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  image: { url: "/og.png", alt: `${profile.name}: hard tasks, honest tests` },
});

export const viewport = barColour("#f2c14e", "#3a2a17");

const schema = {
  "@context": "https://schema.org",
  "@graph": [{ "@type": "WebSite", name: profile.name, alternateName: "engineeredbyankit", url: site.url }, person],
};

export default function Home() {
  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader field="field-honey" />
      <main id="main">
        <Hero />
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-8 sm:pb-24">
          <Services />
          <Projects />
          <section aria-label="Before this" className="pt-10 sm:pt-16">
            <p className="max-w-4xl text-xl leading-9 sm:text-2xl sm:leading-10">{background.text}</p>
            <Link href="/about/" className="text-link mt-6 inline-block font-semibold">
              More about me
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter current="/" />
    </>
  );
}
