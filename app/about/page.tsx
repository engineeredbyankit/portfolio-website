import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Section } from "@/components/ui/section";
import { about, education, experience, offTheClock, profile, site, skills } from "@/lib/content";
import { barColour, pageMetadata } from "@/lib/metadata";
import { person } from "@/lib/person";
import headshot from "@/public/headshot.webp";

export const metadata = pageMetadata({
  title: about.title,
  description: about.description,
  path: "about/",
  type: "profile",
  image: { url: "/og.png", alt: `${profile.name}: hard tasks, honest tests` },
});

export const viewport = barColour("#2b1d13", "#2d211a");

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}about/`,
  mainEntity: person,
};

const social = [
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
];

export default function About() {
  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader field="field-espresso" current="/about/" />
      <main id="main">
        <div className="field field-espresso">
          <section
            aria-labelledby="about-title"
            className="mx-auto grid max-w-6xl gap-12 px-4 pt-10 sm:px-8 sm:pt-14 md:grid-cols-[1fr_16rem] md:items-end lg:grid-cols-[1fr_20rem] lg:gap-20 lg:pt-20"
          >
            <div className="on-field md:pb-[calc(var(--hang)+4rem)]">
              <h1 id="about-title" className="type-display max-w-3xl text-[clamp(2.5rem,8.5vw,4.5rem)]">
                {about.heading}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9">{about.text}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={site.resume} download className="btn btn-ink">
                  <Download className="h-[18px] w-[18px]" aria-hidden="true" />
                  Download resume
                </a>
                {social.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="icon-btn h-12 w-12"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            {/* The photo is a circle on black, so it's a little bigger than its frame. */}
            <div className="aspect-square w-56 overflow-hidden rounded-full md:w-full">
              <Image
                src={headshot}
                alt={`Portrait of ${profile.name}`}
                loading="eager"
                className="h-full w-full scale-[1.03]"
              />
            </div>
          </section>
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-8 sm:pb-24">
          <Section id="experience" title="Experience">
            <ol>
              {experience.map((job) => (
                <li key={job.period} className="border-t border-border py-9 md:grid md:grid-cols-[4fr_8fr] md:gap-10">
                  <div>
                    <h3 className="type-title text-[1.375rem]">{job.role}</h3>
                    <p className="mt-1.5 font-medium">{job.place}</p>
                    <p className="mt-1 text-[15px] text-muted-foreground">{job.period}</p>
                    {job.note && <p className="mt-1 text-[15px] text-muted-foreground">{job.note}</p>}
                  </div>
                  <div className="mt-5 md:mt-0">
                    <ul className="list-disc space-y-3 pl-5 leading-7 marker:text-outline">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="mt-5 pl-5 text-[15px] leading-6 text-muted-foreground">{job.tools}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="skills" title="Skills and education">
            <dl>
              {skills.map((group) => (
                <div key={group.title} className="border-t border-border py-5 md:grid md:grid-cols-[4fr_8fr] md:gap-10">
                  <dt className="font-semibold">{group.title}</dt>
                  <dd className="mt-1 leading-7 text-muted-foreground md:mt-0">{group.items.join(", ")}</dd>
                </div>
              ))}
              {education.map((item) => (
                <div key={item.title} className="border-t border-border py-5 md:grid md:grid-cols-[4fr_8fr] md:gap-10">
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="mt-1 leading-7 text-muted-foreground md:mt-0">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="off-the-clock" title={offTheClock.title}>
            <div className="max-w-3xl space-y-5 text-lg leading-8">
              <p>
                {offTheClock.music}{" "}
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link font-semibold"
                >
                  Hear me on Instagram
                </a>
              </p>
              <p>
                {offTheClock.listening}{" "}
                <Link href="/app/flacdeck/" className="text-link font-semibold">
                  FlacDeck
                </Link>
                .{" "}
                <a href={profile.spotify} target="_blank" rel="noopener noreferrer" className="text-link font-semibold">
                  My playlist on Spotify
                </a>
              </p>
              <p>{offTheClock.rest}</p>
            </div>
          </Section>
        </div>
      </main>
      <SiteFooter current="/about/" />
    </>
  );
}
