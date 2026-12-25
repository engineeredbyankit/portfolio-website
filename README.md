# Ankit Kumar Choudhary — Portfolio Website

The website for my freelance work: what I do for AI teams, the things I've built, my experience and how to reach me. Built with **Next.js**, **Tailwind CSS** and **TypeScript**, exported as a static site and hosted on GitHub Pages.

**Live site:** [https://engineeredbyankit.in/](https://engineeredbyankit.in/)

---

## Pages

| Address | What's there |
| --- | --- |
| [/](https://engineeredbyankit.in/) | What I do for AI teams and my projects, short, and made for clients first |
| [/projects/code-review-grader/](https://engineeredbyankit.in/projects/code-review-grader/) | My [code review grader](https://github.com/engineeredbyankit/code-review-grader), with an example that you can try on the page |
| [/app/flacdeck/](https://engineeredbyankit.in/app/flacdeck/) | [FlacDeck](https://github.com/engineeredbyankit/flacdeck), my music player for the Mac, and its download |
| [/about/](https://engineeredbyankit.in/about/) | Experience, skills, education and what I do off the clock |

## Good to know

- **One colour per page:** every page starts with a flat colour, and something real hangs over its lower edge: the test panel, the grader's example, my photo or FlacDeck's window. The rest is brown and honey, in light and dark. The toggle follows the system setting by default.
- **Test panel on the home page:** it shows the three checks every task passes (starting code fails, reference fix passes, a plausible wrong fix fails). It lights up once with CSS only and stays still when reduced motion is on.
- **The grader's example:** you decide for each review comment if it found the bug, then you see what the grader said. It's the made-up example from the grader's own project.
- **FlacDeck's page:** pick a song and the page takes the colour of its cover. The download button asks GitHub for the newest DMG, so a new release needs no change here.
- **Resume:** the PDF is linked at the top and the bottom of the home, project and About pages.
- **Link previews and search:** every page has its own title, description, address and structured data, plus a picture for links. `robots.txt` and `sitemap.xml` come from the build.
- **Accessible:** semantic headings, skip link, visible focus, AA contrast in both themes.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Theme | next-themes (class based, light and dark) |
| Icons | Lucide React + custom SVG icons |
| Fonts | Google Sans Flex and JetBrains Mono (via `next/font`) |
| Hosting | GitHub Pages (via GitHub Actions) |

---

## Project Structure

```
portfolio-website/
├── app/                              # Layout, pages, global styles, favicon
│   ├── about/                        # /about/
│   ├── app/flacdeck/                 # /app/flacdeck/, its icon and link picture
│   ├── projects/code-review-grader/  # /projects/code-review-grader/ and its link picture
│   ├── globals.css                   # Colours for both themes and for the tops of the pages, buttons, animation
│   ├── layout.tsx                    # Fonts and theme provider
│   ├── not-found.tsx                 # The page for wrong addresses
│   ├── page.tsx                      # Home page
│   ├── robots.ts                     # robots.txt
│   └── sitemap.ts                    # sitemap.xml, a new page needs a line here
├── components/
│   ├── flacdeck/                     # FlacDeck's page: songs, windows, download button, pictures
│   ├── grader/                       # The grader's page: the example you can try
│   ├── home/                         # The home page: hero, services, projects
│   ├── ui/section.tsx                # Shared section heading
│   ├── site-header.tsx               # Name, menu, theme toggle and resume button
│   ├── site-footer.tsx               # Contact and links to all pages
│   ├── test-rig.tsx                  # The panel "How every task is checked"
│   └── ...                           # Icons, theme, email button, structured data
├── lib/
│   ├── content.ts                    # The text of the home and About pages, and all links
│   ├── flacdeck.ts                   # The text of FlacDeck's page and the release
│   ├── grader.ts                     # The text of the grader's page and its example
│   ├── metadata.ts                   # Title, description and link preview of a page
│   └── person.ts                     # Me, for the structured data
├── public/
│   ├── Ankit_Kumar_Choudhary_Resume.pdf
│   ├── headshot.webp
│   ├── og.png                        # Link picture of the home and About pages
│   └── .nojekyll
├── .github/workflows/
│   └── deploy.yml                    # Lint, build and deploy to GitHub Pages
├── next.config.ts
├── package.json
└── postcss.config.mjs
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node.js)

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will hot-reload as you edit files.

### Build for production

```bash
npm run build
```

The static site is exported to the `dist/` directory. This directory is intentionally ignored by Git; the CI/CD workflow rebuilds it on every push.

---

## Deployment

This project is configured to deploy automatically to **GitHub Pages** using a GitHub Actions workflow.

### 1. Push the repository to GitHub

If you haven't already:

```bash
git remote add origin https://github.com/engineeredbyankit/portfolio-website.git
git branch -M main
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to the repository on GitHub.
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment**, select **Source: GitHub Actions**.

### 3. Run the workflow

The workflow `.github/workflows/deploy.yml` triggers on every push to `main` or `master`. It:

1. Checks out the code.
2. Installs dependencies with `npm ci`.
3. Reads the GitHub Pages settings and runs `npm run build` with the matching `basePath` (none on the custom domain, `/portfolio-website` on github.io).
4. Uploads the `dist/` folder to GitHub Pages.

You can also trigger it manually from the **Actions** tab by clicking **Run workflow**.

### 4. Visit the live site

Once the workflow completes, the site is available at:

```
https://engineeredbyankit.in/
```

> The base path comes from the GitHub Pages settings. Only the resume link expects the site at the root of its own domain.

---

## Customisation

- **Text:** edit `lib/content.ts` for the home and About pages, `lib/grader.ts` for the grader and `lib/flacdeck.ts` for FlacDeck.
- **A new project or app:** add its page under `app/projects/` or `app/app/`, a panel in `components/home/projects.tsx`, a link in `components/site-footer.tsx` and a line in `app/sitemap.ts`.
- **FlacDeck's songs and colours:** `components/flacdeck/songs.ts`.
- **Headshot:** replace `public/headshot.webp`.
- **Resume:** replace `public/Ankit_Kumar_Choudhary_Resume.pdf`.
- **Colours:** they are at the top of `app/globals.css`.
- **Link pictures:** `public/og.png` for the home and About pages, and `opengraph-image.jpg` next to the page for the others (1200 × 630).

---

## License

This project is personal and open for reference. Feel free to fork and adapt it for your own portfolio.
