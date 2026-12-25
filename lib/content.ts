export const site = {
  url: "https://engineeredbyankit.in/",
  title: "Ankit Kumar Choudhary: freelance evals for AI coding agents",
  description:
    "I'm a freelance engineer who tests AI coding agents. I build SWE-bench-style tasks from real bugs, with hidden tests that pass correct fixes and catch wrong ones, and I check graders, rubrics and agent runs.",
  resume: "/Ankit_Kumar_Choudhary_Resume.pdf",
};

export const profile = {
  name: "Ankit Kumar Choudhary",
  jobTitle: "Software Engineer, AI Code Evaluation",
  phone: "+91-7067423108",
  email: "ankit@engineeredbyankit.in",
  linkedin: "https://www.linkedin.com/in/engineeredbyankit/",
  github: "https://github.com/engineeredbyankit",
  instagram: "https://instagram.com/sukoonkimehfil",
  spotify: "https://open.spotify.com/playlist/75jiwp9Aoz5l7R2VzmwQSr?si=8512948f50bd4903",
};

export const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Evaluation project")}`;

export const nav = [
  { label: "What I do", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "#contact" },
];

/* Home page */

export const hero = {
  title: ["Hard tasks.", "Honest tests."],
  text: "I'm Ankit, a freelance engineer who tests AI coding agents. I build SWE-bench-style tasks from real bugs in real codebases, with hidden tests that pass correct fixes and catch wrong ones.",
  availability: "Taking on new evaluation projects",
};

/** The three checks every task passes before it ships (the panel in the hero). */
export const verification = {
  title: "How every task is checked",
  command: "pytest tests/hidden",
  steps: [
    { label: "Starting code", note: "The bug is real", result: "fail" },
    { label: "Reference fix", note: "The task can be solved", result: "pass" },
    { label: "Plausible wrong fix", note: "The tests can't be fooled", result: "fail" },
  ] as const,
  verdict: "Only then does a task ship.",
};

export const services = {
  title: "What I do for AI teams",
  intro: "Take one part or the whole job, from finding the bug to the final review.",
  items: [
    {
      title: "Coding tasks for agents",
      text: "Made from real bugs in open source Python and Java projects. You get a pinned Docker environment, hidden tests, a reference solution and proof that wrong fixes fail.",
    },
    {
      title: "Grader and rubric audits",
      text: "I look for the shortcuts an agent could take and close them before they skew your numbers. One grader let an agent pass by skipping every test, and after my fix that fails. In another review I found mistakes in 7 of 12 rubrics.",
    },
    {
      title: "Reviews of agent runs",
      text: "I go through a run step by step, with every command, edit and claim, and write down where it went wrong and why. I also compare models on the same task, with a written reason for every pick.",
    },
    {
      title: "Long builds",
      text: "Whole systems from a written spec, over many turns, with crash tests and planted bugs along the way. An on-call platform I built with an AI model got 60,000 alerts while its workers were killed 2,236 times, and no on-call page was lost or sent twice.",
    },
  ],
  sofar: "So far that's 30+ verified task versions, the largest in a codebase with 355k lines.",
};

export const projects = {
  title: "Things I've built",
  grader: {
    text: "AI tools review a lot of code now, but how many of the real bugs do they find? This tool checks which known bugs a reviewer caught, and which ones they missed.",
    action: "Try it on an example",
  },
  flacdeck: {
    text: "A free FLAC and hi-res music player for the Mac. It plays your files untouched, folder by folder, and takes its colours from the song.",
    action: "Get FlacDeck",
  },
};

export const background = {
  text: "Before this I spent three years on backend systems at Goldman Sachs and Spinny. One service made 280 PDFs a second across 10 nodes. Another one caught sales leads that were passed on without permission, and that saved about $150K a quarter.",
};

export const contact = {
  title: "Tell me what you're evaluating.",
  text: "Send a short note about the models, the codebases and what you need measured. I'm in Bengaluru and work remotely.",
};

/* About page */

export const about = {
  title: "About Ankit Kumar Choudhary, backend engineer in AI evaluation",
  description:
    "Backend engineer from Bengaluru. Built production services at Goldman Sachs and Spinny, and now writes coding problems for AI agents and reviews their code. Experience, skills and resume.",
  heading: "I'm Ankit, a backend engineer from Bengaluru.",
  text: "I built production services at Goldman Sachs and Spinny in Java, Spring Boot, Python and Django. Now I work freelance and remotely. I write coding problems for AI agents and check their code for missed edge cases, weak tests and claims they can't prove.",
};

export const experience = [
  {
    role: "Software Engineer, AI Code Evaluation",
    place: "Freelance, remote",
    period: "Oct 2026 – Present",
    points: [
      "Wrote 30+ verified coding task versions on real open source projects, each with requirements, a pinned Docker environment, hidden tests and a reference solution. Checked that wrong fixes fail and the reference passes.",
      "Graded model-written code on edge cases, patch scope and whether the tests check what they claim, and compared models on the same task, with written reasons for every pick.",
      "Built full applications with the latest AI models as part of testing them. One example, a self-hosted on-call and alerting platform, passed 20 of 20 chaos runs with 60,000 alerts and 2,236 worker kills, and no on-call page was lost or sent twice.",
      "Closed a grader loophole that let an agent pass by skipping every test, and fixed a thread oversubscription problem in the test environment, which cut a benchmark from 7.5 s to 0.45 s.",
      "Reviewed other contributors' tasks and flagged unfair tests, leaked answers and unclear instructions.",
    ],
    tools: "Python, FastAPI, PostgreSQL, Redis Streams, TypeScript, React, Docker, pytest",
  },
  {
    role: "Software Developer II",
    place: "Spinny, Gurugram",
    period: "Dec 2024 – May 2025",
    points: [
      "Designed a distributed system that analyses call logs from 2,500 inspectors to catch unauthorised lead transfers. It caught 300+ cases a month, cut leakage by 22% and saved ₹1.3 Cr (about $150K) a quarter.",
      "Automated part and labour cost calculation for 5,000+ daily inspections, which cut manual effort by 85% and made pricing more consistent.",
    ],
    tools: "Python, Django, MongoDB, Redis, Firebase, Pandas",
  },
  {
    role: "Software Developer",
    place: "Goldman Sachs, Bengaluru",
    period: "Jun 2022 – Aug 2024",
    note: "Interned there in 2021 and 2022",
    points: [
      "Scaled a statement-generation service across 10 nodes with distributed caching to produce 280 PDFs a second, which improved efficiency by 30%.",
      "Built a secure internal app distribution system for banking employees, handling 50+ releases a month with zero deployment downtime and 200 ms version-check APIs.",
      "Co-designed and built a prospect capture service handling 120 transactions a second at 70 ms P99, which raised customer engagement by 23%.",
    ],
    tools: "Java, Spring Boot, Kafka, Hazelcast, SQL, AWS S3",
  },
];

export const skills = [
  { title: "Languages", items: ["Java", "Python", "C++", "TypeScript", "SQL"] },
  {
    title: "Backend",
    items: [
      "Spring Boot",
      "Django",
      "FastAPI",
      "Flask",
      "SQLAlchemy",
      "Kafka",
      "Redis",
      "Hazelcast",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  { title: "Tools and frontend", items: ["Docker", "AWS S3", "Git", "pytest", "React"] },
  {
    title: "Engineering",
    items: ["System design", "distributed systems", "distributed caching", "code review", "test design"],
  },
  {
    title: "AI evaluation",
    items: ["Problem and rubric writing", "reference solutions", "code grading", "model comparison"],
  },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Engineering",
    text: "National Institute of Technology, Patna, 2018\u00a0–\u00a02022",
  },
  { title: "Codeforces Expert", text: "Rating 1800+" },
];

export const offTheClock = {
  title: "Off the clock",
  music:
    "Music is my favourite escape. I play guitar, piano, ukulele and cajon, but singing is where I truly express myself, at home and on stage.",
  listening:
    "I listen to old Hindi songs, mostly Mohammed Rafi, Kishore Kumar, Lata Mangeshkar and Mukesh, on good IEMs and a DAC. For that I made my own player,",
  rest: "I also write Urdu poetry and ghazals, read a lot, and try things in the kitchen when I need a break.",
};
