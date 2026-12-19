# click2hr.com — instructions for Claude

This repo is the live website click2hr.com (Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Edit locally only.** Make the change in your working copy. Do not commit or push yet.
3. **Preview.** Show Danielle what it will look like: publish the site as a private preview artifact (copy `index.html`, `css/`, `js/` and `assets/` so styles and images load). Also give a short list of exactly what changed (old text → new text).
4. **Wait for explicit approval.** Only proceed when she clearly says yes ("approve", "go ahead", "publish"). Anything else — silence, "looks nice", a question, a new request — is not approval. If she asks for tweaks, update the preview and ask again.
5. **Publish.** Commit with a plain-English message describing the change, push to `main`, and tell her it will be live in about a minute.
6. **Undo on request.** If she wants a change reversed, revert that commit (preview first, same approval rule).

Never push to `main` without step 4. Never force-push or rewrite history.

## What's here

- `index.html` — all the page content (text, links, testimonials). Most of Danielle's changes happen here.
- `css/tokens.css` — brand colours, fonts, spacing. Change a colour here and it changes everywhere.
- `css/base.css` — shared building blocks (buttons, section spacing, labels).
- `css/sections.css` — the look of each section, in page order.
- `js/main.js` — phone menu, testimonial arrows, footer year. The page works without it.
- `assets/img/` — photos (`danielle-leenders.jpg`; `hero-singapore-skyline.jpg` once added)
- `robots.txt`, `sitemap.xml` — add any new page to the sitemap
- `.github/workflows/deploy.yml` — auto-deploy. Do not edit unless Sachin asks.

## Style rules

- Keep the existing look, using the tokens in `css/tokens.css` (no new hard-coded colours): dark green gradients, teal accent, mint background, Inter Tight headings, Poppins body text.
- New content follows the existing patterns: a new service is another `service-card`, a new testimonial another `quote-card`. Don't add inline styles.
- British spelling. Short, clear, professional copy. No invented facts, figures, clients or testimonials — ask Danielle instead.
- New photos: resize to about 1200 px on the long side (hero images up to 2000 px), save as JPG in `assets/img/` with a lowercase-hyphenated name, and add descriptive `alt` text.
- Check the page still works on a phone (layouts already wrap; do not add fixed widths).

## Off-limits without Sachin

DNS (GoDaddy — never touch the Google email records or the `blog` record), Coolify, the deploy workflow, GitHub secrets and repo settings.
