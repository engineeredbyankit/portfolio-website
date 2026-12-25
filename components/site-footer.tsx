import Link from "next/link";
import { Download } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { contact, mailto, profile, site } from "@/lib/content";
import { flacdeck } from "@/lib/flacdeck";
import { grader } from "@/lib/grader";

const pages = [
  { label: "Home", href: "/" },
  { label: grader.name, href: `/${grader.path}` },
  { label: flacdeck.name, href: "/app/flacdeck/" },
  { label: "About", href: "/about/" },
];

const elsewhere = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: profile.phone, href: `tel:${profile.phone.replace(/-/g, "")}` },
];

/** The end of every page: how to reach me, and the way to the other pages. `current` is the page's own address. */
export function SiteFooter({ current }: { current?: string }) {
  return (
    <footer className="field-honey on-field bg-(--field)">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-8 sm:pt-24">
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-10">
          <h2 id="contact-title" className="type-headline text-[clamp(2rem,4.6vw,3.25rem)]">
            {contact.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">{contact.text}</p>
          <a
            href={mailto}
            className="type-display mt-9 block py-1 text-[clamp(1.35rem,5.9vw,4.5rem)] [overflow-wrap:anywhere] decoration-[0.06em] underline-offset-[0.16em] hover:underline"
          >
            {profile.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <CopyEmail />
            <a href={site.resume} download className="btn btn-outlined">
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
              Download resume
            </a>
          </div>
        </section>

        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 text-[15px] sm:mt-24 lg:flex-row lg:items-baseline lg:justify-between">
          <nav aria-label="Other pages">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 font-medium">
              {pages
                .filter((page) => page.href !== current)
                .map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="underline-offset-4 hover:underline">
                      {page.label}
                    </Link>
                  </li>
                ))}
              {elsewhere.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="underline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="shrink-0 text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
