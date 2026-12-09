# ianhudson.dev

Personal site of Ian Hudson Vieira: a home page, the Kilo case study (`/kilo`) and the taco-br-mcp demo (`/taco`), built with [Astro](https://astro.build) and Tailwind CSS v4, hosted on Vercel. The look: one dark room, one yellow accent, Archivo Black for headings and Inter for text; the Kilo film and screens are the lit things in it.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
npm run preview  # serve the production build
```

## Where things live

- `src/data/site.ts`: all copy, links and projects. The page, `/resume.json`, `/resume.txt`, `/llms.txt`, `/llms-full.txt`, `/ai-index.json` and the JSON-LD are all generated from this file, so edit it in one place.
- `src/data/kilo.ts`: the Kilo numbers (each with where and when it was counted), the checks, the two bugs and the one-fix walk-through. Recount the numbers before changing them; the commands are at the top of the file.
- `src/views/Home.astro`: the home page, composed from `src/components/` (Nav, Hero, Quality, Projects, Hire, Footer). `src/views/Kilo.astro`: the case study. The files in `src/pages/` only pick the language.
- Languages: English at `/` and `/kilo` (the default), Brazilian Portuguese at `/pt/` and `/pt/kilo`. The words around the data live in `src/i18n.ts`; the Portuguese facts in `src/data/site.pt.ts` and `src/data/kilo.pt.ts`. When you change a fact or number in `site.ts` or `kilo.ts`, change the `.pt.ts` file too. `/taco` and the text files for agents stay English.
- `docs/portfolio-research.md`: how the site compares with other portfolios, what recruiters ask for, and the evidence behind each "What I bring" line. `src/layouts/Base.astro`: head, SEO, Open Graph tags and JSON-LD.
- `src/styles/global.css`: design tokens (`:root` variables), grain, the button and link styles and the shared section and heading classes. A second skin can override the variables with `html[data-theme='...']` and reuse the same markup.
- `src/scripts/motion.ts`: scroll reveals and the footer rise (GSAP). Native scrolling is left alone. It only runs when the visitor has not asked for reduced motion; otherwise the page is fully static.
- `public/`: favicon, `og.png`, `robots.txt`. The sitemap is generated at build time.
- `scripts/og.html` + `npm run og`: regenerate `public/og.png` (needs Playwright with Chromium).
- `vercel.json`: serves the plain-text résumé at `/` when the user agent is curl, Wget or HTTPie. Everyone else gets the page. Try it after deploying with `curl https://ianhudson.dev`.

## CV PDF

There is no CV yet, so nothing links to one. When you have it, save it as `public/cv.pdf`, then add a link in `src/pages/index.astro` and `src/data/site.ts`.

## Deploy (not done yet)

1. Buy the domain, then in Vercel import this repo. The Astro preset is detected automatically.
2. Add `ianhudson.dev` under Project → Settings → Domains and use the exact DNS records Vercel shows.
3. Every push to `main` deploys.

## Adding a blog later

Add `src/content.config.ts` with a Markdown collection, then a `/blog` index and `[slug]` page that reuse `Base.astro`. Add `@astrojs/rss` for a feed. Nothing is set up for it yet.

## Adding the npm link

The npm and MCP registry links for `taco-br-mcp` live in the `projects` list in `src/data/site.ts` and in `src/data/console.ts`.
