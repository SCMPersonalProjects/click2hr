# click2hr.com

Static website for Click2HR: HR operations, advisory and local compliance for international companies across Southeast Asia. Rebuilt from the original Canva site in December 2026.

## Structure

```
index.html          all content (one page, sections in order)
css/tokens.css      design tokens: colours, fonts, spacing, radii
css/base.css        reset, typography, container, buttons
css/sections.css    one block per section, in page order, then responsive rules
js/main.js          progressive enhancement only (menu, carousel arrows, year)
assets/img/         photos
```

No build step and no dependencies: what's in the repo is what's served.

Conventions: BEM-style class names (`block__element--modifier`), colours only via tokens, content stays in HTML (not in JS), every image has `alt` text and explicit `width`/`height`.

## Preview locally

```
python3 -m http.server 8000
```
then open http://localhost:8000.

## Deploy

Pushing to `main` deploys automatically: a GitHub Action joins the tailnet (`tag:ci`) and calls the Coolify deploy webhook. Hosted on the Hostinger VPS via Coolify, same as gmchr.com.

Secrets (repo > Settings > Secrets > Actions): `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `COOLIFY_TOKEN`, `COOLIFY_WEBHOOK`.

## DNS

The domain is registered at GoDaddy and its DNS stays there. Only the `@` and `www` records point at the VPS. The Google Workspace email records (MX, SPF/DKIM TXT, Google verification) are left untouched.

## Open items

- Hero photo (`assets/img/hero-singapore-skyline.jpg`): export from Canva, then uncomment the `<img>` in the hero.
- Danielle's LinkedIn URL ("Connect with me") and the Click2HR company LinkedIn URL: marked `TODO` in `index.html`.
- Confirm the contact email (`contact@click2hr.com`).
