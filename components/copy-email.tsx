"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { mailto, profile } from "@/lib/content";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailto;
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <button type="button" onClick={copy} className="btn btn-ink">
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
