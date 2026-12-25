import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { flacdeck } from "@/lib/flacdeck";
import { grader } from "@/lib/grader";

export const metadata: Metadata = { title: "Page not found" };

const pages = [
  { label: "Home", href: "/" },
  { label: grader.name, href: `/${grader.path}` },
  { label: flacdeck.name, href: "/app/flacdeck/" },
  { label: "About me", href: "/about/" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader field="field-honey" />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-20 sm:px-8 sm:py-28">
        <h1 className="type-display text-[clamp(2.75rem,9vw,5.5rem)]">There&apos;s no page here.</h1>
        <p className="mt-6 text-xl">Maybe you were looking for one of these:</p>
        <ul className="mt-6 space-y-3 text-xl font-semibold">
          {pages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="text-link">
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
