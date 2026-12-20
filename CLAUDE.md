# click2hr.com — instructions for Claude

This repo is the live website click2hr.com (Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Edit locally only.** Make the change in your working copy. Do not commit or push yet.
3. **Preview.** Run `npm run preview` (a build with relative links, written to `_preview/`), then show Danielle what it will look like: publish the whole `_preview/` folder (all `.html`, `css/`, `js/` and `assets/` files) as a private preview artifact. Never publish `_site/` as a preview: its links start at the top of the domain and break in the preview viewer. Also give a short list of exactly what changed (old text → new text).
4. **Wait for explicit approval.** Only proceed when she clearly says yes ("approve", "go ahead", "publish"). Anything else — silence, "looks nice", a question, a new request — is not approval. If she asks for tweaks, update the preview and ask again.
5. **Publish.** Commit with a plain-English message describing the change, push to `main`, and tell her it will be live in about a minute.
6. **Undo on request.** If she wants a change reversed, revert that commit (preview first, same approval rule).

Never push to `main` without step 4. Never force-push or rewrite history.

## What's here

The site is built with Eleventy: source files in `src/`, built pages in `_site/` (never edit `_site/`).

- `src/index.njk` — home page content (text, testimonials). Most of Danielle's home page changes happen here.
- `src/_data/site.js` — contact details used everywhere: email, WhatsApp, LinkedIn, address, UEN.
- `src/_includes/partials/` — header and footer shared by every page.
- `src/_includes/layouts/` — page templates (`base.njk` for all pages, `post.njk` for articles).
- `src/blog/posts/` — one Markdown file per article. The file name becomes the address: `my-topic.md` → `click2hr.com/blog/my-topic/`.
- `src/css/` — `tokens.css` (colours, fonts, spacing), `base.css` (shared pieces), `sections.css` (home page), `blog.css` (blog).
- `src/js/main.js` — phone menu, testimonial arrows, fade-in. Pages work without it.
- `src/assets/img/` — photos; article images in `src/assets/img/blog/`.
- `Dockerfile`, `nginx.conf`, `.github/workflows/deploy.yml` — build and hosting. Do not edit unless Sachin asks.

## Adding an article

Copy an existing file in `src/blog/posts/`, rename it to the new address (lowercase, hyphens), and change the front matter (title, description, date, category, image, imageAlt, intro) and the body. Optional parts — `callout`, `highlights`, `pullQuote`, `faqs`, `cta` — are described at the top of `src/_includes/layouts/post.njk`. Add the image to `src/assets/img/blog/` (about 1200 px wide, JPG). New articles appear on `/blog/` automatically, newest first. The "On this page" menu is built automatically from the article's `##` headings, so give each section a clear `##` heading.

## Style rules

- Keep the existing look, using the tokens in `src/css/tokens.css` (no new hard-coded colours): dark green gradients, teal accent, mint background, Libre Franklin headings, Poppins body text.
- New content follows the existing patterns: a new service is another `service-card`, a new testimonial another `quote-card`. Don't add inline styles.
- British spelling. Short, clear, professional copy. No invented facts, figures, clients or testimonials — ask Danielle instead.
- New photos: resize to about 1200 px on the long side (hero images up to 2000 px), save as JPG in `src/assets/img/` with a lowercase-hyphenated name, and add descriptive `alt` text.
- Check the page still works on a phone (layouts already wrap; do not add fixed widths).

## Off-limits without Sachin

DNS (GoDaddy — never touch the Google email records ; the `blog` record moves to the VPS only at the planned switch), Coolify, the deploy workflow, GitHub secrets and repo settings.
