import type { Verdict as Kind } from "@/lib/grader";

const looks: Record<Kind, { label: string; className: string }> = {
  caught: { label: "Caught", className: "bg-pass-soft text-pass" },
  close: { label: "Close", className: "bg-honey-soft text-on-honey-soft" },
  other: { label: "Not this bug", className: "bg-surface-high text-muted-foreground" },
};

/** What the grader says about one comment. */
export function Verdict({ kind }: { kind: Kind }) {
  const { label, className } = looks[kind];
  return (
    <span className={`inline-block shrink-0 rounded-full px-3 py-1 text-[13px] leading-5 font-semibold ${className}`}>
      {label}
    </span>
  );
}
