"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/content";
import { flacdeck } from "@/lib/flacdeck";
import { Download } from "./download";
import styles from "./flacdeck.module.css";
import { Homebrew } from "./homebrew";
import logo from "./pictures/logo.webp";
import { Shot } from "./shot";
import { songs } from "./songs";

/**
 * The top of the page. Picking a song brings its window to the front and colours the page behind
 * it, the way FlacDeck colours its own window.
 */
export function Stage() {
  const [picked, setPicked] = useState(0);
  const song = songs[picked];

  return (
    <div
      className={`${styles.stage} ${song.light ? styles.graphite : styles.silver}`}
      style={{ "--field": song.field, "--ink": song.ink, "--soft": song.soft } as CSSProperties}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <header className="flex h-16 items-center justify-between gap-3">
          <Link href="/" className="truncate text-[15px] font-semibold underline-offset-4 hover:underline sm:text-base">
            {profile.name}
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={flacdeck.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="FlacDeck on GitHub (opens in a new tab)"
              className="icon-btn"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <ThemeToggle />
          </div>
        </header>

        <div className="flex flex-col gap-8 pt-6 sm:pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="sm:flex sm:items-start sm:gap-7">
            <Image src={logo} alt="" loading="eager" className="h-20 w-20 shrink-0 sm:h-32 sm:w-32" />
            <div className="mt-5 sm:mt-0">
              <h1 className="type-display text-[clamp(3.25rem,9vw,5.5rem)]">{flacdeck.name}</h1>
              <p className="mt-4 max-w-xl text-lg leading-7 text-muted-foreground sm:text-xl sm:leading-8 sm:text-balance!">
                {flacdeck.lead}
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <Download />
            <p className="mt-4 hidden text-[15px] leading-6 text-muted-foreground sm:block">Or with Homebrew:</p>
            <Homebrew className="mt-1 hidden max-w-xs justify-between sm:flex" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-7">
          <div role="radiogroup" aria-label="Song" className="flex shrink-0 gap-3 sm:gap-4">
            {songs.map((option, i) => (
              <label key={option.id} className={styles.pick}>
                <input
                  type="radio"
                  name="song"
                  id={option.id}
                  checked={i === picked}
                  onChange={() => setPicked(i)}
                  className="sr-only"
                />
                <Image
                  src={option.cover}
                  alt={`${option.title} by ${option.artist}`}
                  loading="eager"
                  className={styles.cover}
                />
              </label>
            ))}
          </div>
          <p className="leading-6">
            <span className="block font-semibold">Pick a song</span>
            <span className="block text-muted-foreground">FlacDeck takes its colours from the cover.</span>
          </p>
        </div>

        <div className="pt-6 sm:pt-8">
          <div className={styles.deck}>
            {songs.map((option, i) => {
              const depth = (i - picked + songs.length) % songs.length;
              return (
                // Clicking a window is a shortcut, the covers above are the real control.
                <div
                  key={option.id}
                  onClick={() => setPicked(i)}
                  className={`${styles.window} ${depth === 0 ? styles.front : ""}`}
                  style={{ "--depth": depth } as CSSProperties}
                >
                  <Shot
                    small={option.small}
                    large={option.large}
                    alt={depth === 0 ? option.alt : ""}
                    sizes="(min-width: 72rem) 68rem, 100vw"
                    loading="eager"
                    priority={i === 0 ? "high" : "low"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
