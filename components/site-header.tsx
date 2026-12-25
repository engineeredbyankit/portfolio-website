import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { nav, profile, site } from "@/lib/content";
import headshot from "@/public/headshot.webp";

/** `field` is the colour class of the page's top, `current` the page's own address in the menu. */
export function SiteHeader({ field, current }: { field: string; current?: string }) {
  return (
    <>
      <a
        href="#main"
        className="btn btn-filled fixed top-3 left-3 z-50 -translate-y-24 opacity-0 focus:translate-y-0 focus:opacity-100"
      >
        Skip to content
      </a>
      <header className={`${field} on-field bg-(--field)`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-4 py-3 sm:px-8 lg:gap-x-8 lg:py-4">
          <Link
            href="/"
            className="flex min-h-9 min-w-0 flex-1 items-center gap-3 font-semibold underline-offset-4 hover:underline lg:flex-none"
          >
            <Image
              src={headshot}
              alt=""
              width={72}
              height={72}
              className="h-9 w-9 shrink-0 rounded-full object-cover max-[339px]:hidden"
            />
            <span className="truncate text-sm min-[380px]:text-[15px] sm:text-base">{profile.name}</span>
          </Link>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:order-last lg:ml-0">
            <ThemeToggle />
            <a
              href={site.resume}
              download
              aria-label="Download resume"
              className="btn btn-outlined btn-small w-10 px-0 sm:w-auto sm:px-[1.125rem]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Resume</span>
            </a>
          </div>

          <nav aria-label="Main" className="w-full lg:ml-auto lg:w-auto">
            <ul className="flex justify-between gap-x-3 pt-2 text-[15px] font-medium sm:justify-start sm:gap-x-7 lg:pt-0">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.href === current ? "page" : undefined}
                    className="inline-block py-2 decoration-2 underline-offset-4 hover:underline aria-[current]:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
