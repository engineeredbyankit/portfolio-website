import { Mail } from "lucide-react";
import { TestRig } from "@/components/test-rig";
import { hero, mailto } from "@/lib/content";

export function Hero() {
  return (
    <div className="field field-honey">
      <section
        aria-labelledby="hero-title"
        className="mx-auto grid max-w-6xl gap-12 px-4 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-14 lg:pt-20"
      >
        <div className="on-field lg:pb-[calc(var(--hang)+5rem)]">
          <h1
            id="hero-title"
            className="type-display text-[clamp(2.75rem,14.4vw,6.5rem)] lg:text-[clamp(4.75rem,7.4vw,6.75rem)]"
          >
            {hero.title.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 sm:text-xl sm:leading-9">{hero.text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={mailto} className="btn btn-ink">
              <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
              Email me about a project
            </a>
            <p className="text-[15px] text-muted-foreground">{hero.availability}</p>
          </div>
        </div>
        <TestRig />
      </section>
    </div>
  );
}
