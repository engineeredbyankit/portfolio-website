"use client";

import { useState } from "react";
import { example } from "@/lib/grader";
import { Verdict } from "./verdict";

const choices = [
  { value: true, label: "Found it" },
  { value: false, label: "Didn't" },
];

type Comment = (typeof example.comments)[number];

const agrees = (comment: Comment, answer: boolean) => answer === (comment.verdict === "caught");

/** The example from the grader's project, to try by hand: you decide first, then you see what the grader said. */
export function Judge() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const { comments } = example;
  const answered = Object.keys(answers).length;
  const agreed = comments.filter((c) => c.id in answers && agrees(c, answers[c.id])).length;

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-card border border-border bg-surface-bright shadow-[0_1.5rem_3rem_-1.5rem_rgb(0_0_0/0.35)] lg:grid-cols-[5fr_7fr]">
      <div className="border-b border-border p-5 sm:p-8 lg:border-r lg:border-b-0">
        <h2 className="type-headline text-[1.75rem]">You be the judge</h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          This change has one known bug. A reviewer looked at it 3 times and left 5 comments. Which ones found the bug?
        </p>

        <figure className="mt-6">
          <figcaption className="font-mono text-[13px] text-muted-foreground">{example.file}</figcaption>
          <pre className="mt-2 overflow-x-auto rounded-2xl border border-border bg-background py-3 font-mono text-[clamp(11.25px,3.2vw,13px)] leading-7">
            <code className="block w-max min-w-full">
              {example.code.map((row, i) => (
                <span
                  key={row.line}
                  className={`block px-2 sm:px-4 ${row.bug ? "bg-fail-soft text-fail" : ""} ${i === 1 ? "mt-3" : ""}`}
                >
                  <span
                    className={`mr-2.5 inline-block w-5 text-right select-none sm:mr-4 ${row.bug ? "" : "text-muted-foreground"}`}
                  >
                    {row.line}
                  </span>
                  {row.text}
                </span>
              ))}
            </code>
          </pre>
        </figure>

        <p className="mt-6 leading-7">
          <span className="font-semibold">The known bug: </span>
          {example.bug}
        </p>
        <p className="mt-6 text-[15px] leading-6 text-muted-foreground">
          It&apos;s the made-up example from the project.
        </p>
      </div>

      <div className="p-5 sm:p-8">
        <ol className="-my-5 divide-y divide-border">
          {comments.map((comment) => {
            const answer = answers[comment.id];
            return (
              <li key={comment.id} className="py-5">
                <p className="text-[15px] text-muted-foreground">
                  Review {comment.run}, {comment.place}
                </p>
                <div className="mt-1 gap-6 sm:flex sm:items-start sm:justify-between">
                  <p className="leading-7 font-medium" id={comment.id}>
                    “{comment.text}”
                  </p>
                  <div role="group" aria-labelledby={comment.id} className="mt-3 flex shrink-0 gap-2 sm:mt-0">
                    {choices.map((choice) => (
                      <button
                        key={choice.label}
                        type="button"
                        aria-pressed={answer === choice.value}
                        onClick={() => setAnswers({ ...answers, [comment.id]: choice.value })}
                        className="btn btn-outlined h-9 px-4 text-sm aria-pressed:border-transparent aria-pressed:bg-foreground aria-pressed:text-background"
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div aria-live="polite">
                  {answer !== undefined && (
                    <div className="mt-3 text-[15px] leading-7 sm:flex sm:items-start sm:gap-3">
                      <Verdict kind={comment.verdict} />
                      <p className="mt-1.5 sm:mt-0">
                        <span className="font-semibold">
                          {agrees(comment, answer) ? "The grader agrees with you." : "The grader disagrees."}
                        </span>{" "}
                        {comment.why}
                      </p>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <p aria-live="polite" className="mt-10 rounded-2xl bg-surface p-5 leading-7">
          {answered < comments.length ? (
            <span className="text-muted-foreground">
              {answered === 0 ? "Decide on all 5 to see the result." : `${comments.length - answered} to go.`}
            </span>
          ) : (
            <>
              <span className="font-semibold">{example.result}</span> You and the grader agreed on {agreed} of{" "}
              {comments.length} comments.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
