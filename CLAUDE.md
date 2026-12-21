# click2hr.com — instructions for Claude

This repo is the live website click2hr.com (Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Clarify the requested change, exact wording, placement and images. Do not guess.
2. **Preview.** Before editing, show the exact old text → new text or image replacements and ask "Shall I publish this?"
3. **Wait for explicit approval.** Only proceed after clear approval. For tweaks, show the revised preview and ask again.
4. **Implement and validate.** Prepare changes locally where possible. Review affected files, consistency and risks. Choose validation appropriate to the change; npm ci and npm run build are not mandatory. Straightforward editorial changes may be made directly through GitHub after review.
5. **Publish.** Once validated, commit and push to main with a plain-English summary and list of old → new changes.
6. **Verify.** Check publication where possible and report any issues or validation limitations.
7. **Undo.** Preview the reversal, obtain explicit approval, then revert the relevant commit and push.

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

### Checks for every new article

- Use the shared article styles in `src/css/blog.css` for all tables. Keep a visible outer border and horizontal and vertical cell borders. On phones, stacked rows should retain an outer border and a divider between entries. Verify readability and check for horizontal overflow on desktop and mobile.
- Review existing articles for links in both directions. Link from the new article to relevant earlier pieces and from older articles to the new one wherever the reader would benefit. Use descriptive wording in context. Preserve source citations, avoid duplicate or forced links, and verify the actual published paths against the articles' permalinks. Include changes to older articles in the publication preview.

## Style rules

- Keep the existing look, using the tokens in `src/css/tokens.css` (no new hard-coded colours): dark green gradients, teal accent, mint background, Libre Franklin headings, Poppins body text.
- New content follows the existing patterns: a new service is another `service-card`, a new testimonial another `quote-card`. Don't add inline styles.
- British spelling. Short, clear, professional copy. No invented facts, figures, clients or testimonials — ask Danielle instead.
- New photos: resize to about 1200 px on the long side (hero images up to 2000 px), save as JPG in `src/assets/img/` with a lowercase-hyphenated name, and add descriptive `alt` text.
- Check the page still works on a phone (layouts already wrap; do not add fixed widths).

## Off-limits without Sachin

DNS (GoDaddy — never touch the Google email records ; the `blog` record moves to the VPS only at the planned switch), Coolify, the deploy workflow, GitHub secrets and repo settings.
