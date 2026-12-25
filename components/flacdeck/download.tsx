"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowDownToLine } from "lucide-react";
import { flacdeck, release } from "@/lib/flacdeck";
import styles from "./flacdeck.module.css";

type Asset = { name: string; size: number; browser_download_url: string };

let latest: Promise<typeof release> | undefined;

/** Asks GitHub for the newest release, so a new version needs no change on this site. */
function fetchLatest() {
  latest ??= fetch(flacdeck.links.latestRelease)
    .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
    .then((data: { tag_name: string; assets: Asset[] }) => {
      const dmg = data.assets.find((asset) => asset.name.endsWith(".dmg"));
      return dmg ? { version: data.tag_name, bytes: dmg.size, url: dmg.browser_download_url } : release;
    })
    .catch(() => release);
  return latest;
}

// iPads say they're a Mac too, but they have a touchscreen.
const isMac = () => /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;
const never = () => () => {};

export function Download() {
  const [current, setCurrent] = useState(release);
  const [started, setStarted] = useState(false);
  const onMac = useSyncExternalStore(never, isMac, () => true);

  useEffect(() => {
    let gone = false;
    fetchLatest().then((newest) => {
      if (!gone) setCurrent(newest);
    });
    return () => {
      gone = true;
    };
  }, []);

  return (
    <div>
      <a href={current.url} onClick={() => setStarted(true)} className={styles.download}>
        <ArrowDownToLine className="h-5 w-5" aria-hidden="true" />
        Download for Mac
      </a>
      <p className="mt-3.5 max-w-xs text-[15px] leading-6 text-muted-foreground" aria-live="polite">
        {started ? (
          <>
            It&apos;s downloading.{" "}
            <a href="#install" className="font-semibold text-foreground underline underline-offset-4">
              How to open it the first time
            </a>
          </>
        ) : (
          <>
            Version {current.version}, {Math.round(current.bytes / 1e6)} MB.{" "}
            {onMac ? flacdeck.needs : "It runs on the Mac, so open this page there."}
          </>
        )}
      </p>
    </div>
  );
}
