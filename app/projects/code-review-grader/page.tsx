import { GithubIcon } from "@/components/icons";
import { Judge } from "@/components/grader/judge";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Section } from "@/components/ui/section";
import { profile, site } from "@/lib/content";
import { facts, grader, limits, results, steps, why } from "@/lib/grader";
import { barColour, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: grader.title, description: grader.description, path: grader.path });

export const viewport = barColour("#2f4f2d", "#263f25");

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: grader.name,
  description: grader.description,
  url: grader.url,
  codeRepository: grader.links.repo,
  programmingLanguage: "Python",
  author: { "@type": "Person", name: profile.name, url: site.url },
};

export default function GraderPage() {
  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader field="field-green" />
      <main id="main">
        <div className="field field-green">
          <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-8 sm:pt-14 lg:pt-20">
            <div className="on-field flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
              <div>
                <h1 className="type-display text-[clamp(2.75rem,10vw,5.5rem)]">{grader.name}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9">{grader.lead}</p>
              </div>
              <a
                href={grader.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink shrink-0 self-start lg:self-end"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
                Code on GitHub
              </a>
            </div>
            <div className="mt-12 sm:mt-16">
              <Judge />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-8 sm:pb-24">
          <Section id="how" title={steps.title}>
            <ol className="grid gap-9 md:grid-cols-3 md:gap-10">
              {steps.items.map((step, i) => (
                <li key={step.title}>
                  <p className="type-headline text-4xl text-primary" aria-hidden="true">
                    {i + 1}
                  </p>
                  <h3 className="type-title mt-3 text-[1.375rem]">{step.title}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-9 max-w-2xl text-lg leading-8 font-medium">{steps.after}</p>
          </Section>

          <Section id="results" title={results.title} intro={results.intro}>
            <dl>
              {results.items.map((item) => (
                <div key={item.name} className="border-t border-border py-5 md:grid md:grid-cols-[4fr_8fr] md:gap-10">
                  <dt className="type-title text-[1.1875rem]">{item.name}</dt>
                  <dd className="mt-1 leading-7 text-muted-foreground md:mt-0">{item.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <section aria-labelledby="why-title" className="rounded-panel bg-surface p-7 sm:p-12 lg:p-16">
            <h2 id="why-title" className="type-headline text-[clamp(2rem,4.2vw,2.875rem)]">
              {why.title}
            </h2>
            <p className="mt-6 max-w-4xl text-xl leading-9 sm:text-2xl sm:leading-10">{why.text}</p>
          </section>

          <Section id="limits" title={limits.title}>
            <ul className="max-w-3xl list-disc space-y-4 pl-5 text-lg leading-8 marker:text-outline">
              {limits.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <div className="grid gap-x-14 gap-y-8 border-t border-border pt-10 md:grid-cols-2">
            {facts.map((fact) => (
              <section key={fact.title}>
                <h2 className="type-title text-[1.1875rem]">{fact.title}</h2>
                <p className="mt-2 leading-7 text-muted-foreground">{fact.text}</p>
              </section>
            ))}
          </div>
          <p className="mt-10 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
            <a href={grader.links.readme} target="_blank" rel="noopener noreferrer" className="text-link">
              Read the full README
            </a>
            <a href={grader.links.example} target="_blank" rel="noopener noreferrer" className="text-link">
              See the files of the example
            </a>
          </p>
        </div>
      </main>
      <SiteFooter current={`/${grader.path}`} />
    </>
  );
}
