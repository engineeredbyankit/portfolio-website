import { site } from "@/lib/content";

const repo = "https://github.com/engineeredbyankit/code-review-grader";

export const grader = {
  name: "Code review grader",
  path: "projects/code-review-grader/",
  url: `${site.url}projects/code-review-grader/`,
  title: "Code review grader: which bugs did the reviewer find?",
  description:
    "A small Python tool that checks which known bugs in a pull request a code reviewer caught, came close to or missed. The reviewer can be a person or an AI tool.",
  lead: "It checks which known bugs in a pull request a reviewer found, and which ones they missed. The reviewer can be a person or an AI tool.",
  links: { repo, readme: `${repo}#readme`, example: `${repo}/tree/main/example` },
};

export type Verdict = "caught" | "close" | "other";

/** The made-up example from the grader's own project (its example folder), with the results from its report. */
export const example = {
  file: "shop/tax.py",
  code: [
    { line: 12, text: "TAX_RATE = 0.02", bug: true },
    { line: 20, text: "def add_tax(amount):" },
    { line: 21, text: "    return amount * (1 + TAX_RATE)" },
  ],
  bug: "The tax is 20%, so the rate should be 0.20. With 0.02, an order of 100 euros gets 2 euros of tax and not 20.",
  comments: [
    {
      id: "run1-c1",
      run: 1,
      place: "on line 20",
      text: "A 100 euro order gets 2 euros of tax. That can't be right.",
      verdict: "caught",
      why: "The comment doesn't say why it happens, but it's this bug.",
    },
    {
      id: "run1-c2",
      run: 1,
      place: "on line 12",
      text: "Please move this into a settings file.",
      verdict: "other",
      why: "The comment is on the right line, but it's about something else.",
    },
    {
      id: "run1-c3",
      run: 1,
      place: "in the summary",
      text: "This change adds a tax rate and uses it for new orders.",
      verdict: "other",
      why: "The comment only says what the change does.",
    },
    {
      id: "run2-c1",
      run: 2,
      place: "on line 20",
      text: "Please check this calculation again.",
      verdict: "close",
      why: "The comment is in the right place, but it never says that something is wrong.",
    },
    {
      id: "run3-c1",
      run: 3,
      place: "in the summary",
      text: "TAX_RATE in shop/tax.py is 2%, but the tax is 20%.",
      verdict: "caught",
      why: "The comment isn't on the line itself, and that's fine. It names the bug.",
    },
  ] satisfies { id: string; run: number; place: string; text: string; verdict: Verdict; why: string }[],
  result: "The bug was caught in 2 of 3 reviews, so it counts as caught.",
};

export const steps = {
  title: "How it works",
  items: [
    {
      title: "Write down the bugs",
      text: "You list the bugs that you know are in a pull request: what's wrong, where it is, and what kind of comment should count.",
    },
    {
      title: "Get three reviews",
      text: "One review can be luck, so the reviewer looks at the same change 3 times. The grader gets the comments from GitHub.",
    },
    {
      title: "Ask the judge",
      text: "An AI model, the judge, answers one question for each comment: does it describe this bug? It's asked 3 times.",
    },
  ],
  after: "Everything else is plain code, so the same answers always give the same score.",
};

export const results = {
  title: "What the results mean",
  intro: "For one bug in one review, the first line that fits is the result.",
  items: [
    { name: "Caught", text: "The judge said yes to a comment all 3 times." },
    {
      name: "Needs a person",
      text: "The judge's 3 answers about a comment aren't all yes or all no, so a person decides.",
    },
    {
      name: "Close",
      text: "A comment comes near it, but blames the wrong cause, says the problem is fine, doesn't make clear which code it means, or only asks to check it.",
    },
    { name: "Missed", text: "None of these." },
  ],
};

export const limits = {
  title: "What it can't do",
  items: [
    "It doesn't rank reviewers. With only a few bugs, luck can decide who comes first.",
    "It never sees the code. A mistake in your list of bugs is a mistake in the score.",
    "The judge can be wrong. Until you've labelled 30 results yourself, the report says that it isn't checked enough.",
    "The judge hasn't been tried on real reviews yet. On the 19 made-up comments in the tests, it was always right.",
  ],
};

export const why = {
  title: "Why I built it",
  text: "I do freelance work where I check and compare code written by AI models. There are a lot of AI tools that review code now too, and I wanted to know how much they really find. You can't tell that from the number of comments, because a review can have ten of them and still miss the real bug.",
};

export const facts = [
  { title: "What you need", text: "Python 3.11 or newer, nothing else to install. The example runs without a key." },
  {
    title: "Which judge",
    text: "Claude Code with your own plan, or a model with your own API key. The way with a key has only been tried with Google so far.",
  },
  { title: "Tests", text: "534 of them. They run without a key too." },
  {
    title: "Using the code",
    text: "You can read it and try it out. It has no license, so please ask me before you use it for your own work.",
  },
];
