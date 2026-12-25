"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { flacdeck } from "@/lib/flacdeck";

/** The command for Homebrew, with a button that copies it. */
export function Homebrew({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const command = useRef<HTMLElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(flacdeck.homebrew.join(" "));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser doesn't let us copy, so select it for them.
      if (command.current) window.getSelection()?.selectAllChildren(command.current);
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <code ref={command} className="font-mono text-sm leading-6">
        <span className="whitespace-nowrap">{flacdeck.homebrew[0]}</span>{" "}
        <span className="whitespace-nowrap">{flacdeck.homebrew[1]}</span>
      </code>
      <button type="button" onClick={copy} aria-label="Copy the Homebrew command" className="icon-btn">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {copied && "Copied"}
      </span>
    </div>
  );
}
