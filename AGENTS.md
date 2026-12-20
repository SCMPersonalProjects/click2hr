# click2hr.com — instructions for AI assistants (Codex / ChatGPT and others)

This repo is the live website click2hr.com (Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: propose, preview, Danielle approves

Every change that reaches the `main` branch goes live within about a minute (GitHub Action → Coolify). So:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Make the change on a new branch and open a pull request.** Never push to `main` directly. Give the pull request a plain-English title (for example "Update the About text").
3. **Check it builds.** Run `npm ci` once, then `npm run build`. Fix any error before opening or updating the pull request.
4. **Describe exactly what changed** in the pull request description and in your reply to Danielle: a short list of old text → new text, or which photo was replaced.
5. **Preview.** A preview link is posted automatically on the pull request about a minute after it opens or changes (GitHub Action "PR preview"). Tell Danielle to open that link to check the change.
6. **Danielle approves by merging.** She presses **Merge pull request** on GitHub when she is happy; that publishes it. Never merge it yourself. If she asks for tweaks, update the same pull request.
7. **Undo on request.** To reverse a published change, open a new pull request that reverts it (same preview and approval).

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
- `Dockerfile`, `nginx.conf`, `.github/workflows/` (`deploy.yml` publishes `main`, `pr-preview.yml` builds pull-request previews) — build and hosting. Do not edit unless Sachin asks.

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
