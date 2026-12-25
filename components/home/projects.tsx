import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import lowTideSmall from "@/components/flacdeck/pictures/low-tide-1180.webp";
import lowTideLarge from "@/components/flacdeck/pictures/low-tide-2360.webp";
import logo from "@/components/flacdeck/pictures/logo.webp";
import { Shot } from "@/components/flacdeck/shot";
import { songs } from "@/components/flacdeck/songs";
import { Verdict } from "@/components/grader/verdict";
import { Section } from "@/components/ui/section";
import { projects } from "@/lib/content";
import { flacdeck } from "@/lib/flacdeck";
import { example, grader } from "@/lib/grader";

/** A project in the colour of its own page, with a piece of it running off the bottom. The whole panel is the link. */
function Panel({
  href,
  title,
  text,
  action,
  className = "",
  style,
  children,
}: {
  href: string;
  title: ReactNode;
  text: string;
  action: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-card bg-(--field) sm:rounded-panel ${className}`}
      style={style}
    >
      <div className="on-field p-7 sm:p-10">
        <h3 className="type-headline flex min-h-14 items-center gap-4 text-[1.875rem] sm:min-h-16 sm:text-[2.25rem]">
          {title}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-7 text-muted-foreground">{text}</p>
        <Link
          href={href}
          className="text-link mt-5 inline-block font-semibold group-hover:decoration-2 after:absolute after:inset-0 after:rounded-card sm:after:rounded-panel"
        >
          {action}
        </Link>
      </div>
      <div className="flex-1">{children}</div>
    </article>
  );
}

export function Projects() {
  const [tide] = songs;
  const runs = example.comments.filter((comment) => comment.verdict !== "other");

  return (
    <Section id="projects" title={projects.title}>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          href={`/${grader.path}`}
          title={grader.name}
          text={projects.grader.text}
          action={projects.grader.action}
          className="field-green"
        >
          <div className="mx-7 h-full rounded-t-card bg-background px-6 pt-6 pb-3 sm:mx-10 sm:px-7 sm:pt-7">
            <p className="text-[15px] leading-6">
              <span className="font-semibold">Known bug: </span>
              the tax is 20%, but it says{" "}
              <code className="font-mono text-[13px] whitespace-nowrap">{example.code[0].text}</code>
            </p>
            <ol className="mt-5">
              {runs.map((comment) => (
                <li
                  key={comment.id}
                  className="flex items-start justify-between gap-5 border-t border-border py-4 text-[15px] leading-6"
                >
                  <span>
                    <span className="block text-sm text-muted-foreground">Review {comment.run}</span>“{comment.text}”
                  </span>
                  <Verdict kind={comment.verdict} />
                </li>
              ))}
            </ol>
          </div>
        </Panel>

        <Panel
          href="/app/flacdeck/"
          title={
            <>
              <Image src={logo} alt="" className="h-14 w-14 sm:h-16 sm:w-16" />
              {flacdeck.name}
            </>
          }
          text={projects.flacdeck.text}
          action={projects.flacdeck.action}
          style={{ "--field": tide.field, "--ink": tide.ink, "--soft": tide.soft } as CSSProperties}
        >
          <div className="ml-7 h-[23.5rem] overflow-hidden rounded-tl-xl sm:ml-10 lg:h-full lg:min-h-[23.5rem]">
            <div className="h-0 w-[46rem]">
              <Shot
                small={lowTideSmall}
                large={lowTideLarge}
                alt="FlacDeck playing a song, with the window in the colours of the cover"
                sizes="46rem"
              />
            </div>
          </div>
        </Panel>
      </div>
    </Section>
  );
}
