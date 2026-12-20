# click2hr.com

Static website for Click2HR: HR operations, advisory and local compliance for international companies across Southeast Asia. Rebuilt from the original Canva site in December 2026.

## Structure

Built with [Eleventy](https://www.11ty.dev/) (static site generator). Source in `src/`, output in `_site/`.

```
src/
  index.njk               home page content
  blog/index.njk          article list (/blog/)
  blog/posts/*.md         one Markdown file per article (/blog/<file-name>/)
  _data/site.js           contact details and company facts used site-wide
  _includes/layouts/      base.njk (every page), post.njk (articles)
  _includes/partials/     header, footer, article building blocks
  css/                    tokens.css, base.css, sections.css (home), blog.css
  js/main.js              progressive enhancement only
  assets/img/             photos (blog images in assets/img/blog/)
eleventy.config.js        build config (filters, passthrough copies)
Dockerfile, nginx.conf    production image: Node build stage + nginx
```

Design values (colours, sizes, fonts) come from the original Canva design data of the live site. Fonts are self-hosted in `src/assets/fonts/` (no Google Fonts dependency).

Conventions: BEM-style class names, colours only via tokens, content in templates/Markdown (not JS), contact details only in `site.js`, every image has `alt` text and explicit `width`/`height`.

## Develop locally

```
npm install
npm start          # dev server with live reload on http://localhost:8080
npm run build      # build into _site/ (what the live site serves)
npm run preview    # build into _preview/ with relative links, for private preview links
```

## Deploy

Coolify builds the `Dockerfile` (Node builds the site, nginx serves it). Pushing to `main` deploys automatically: a GitHub Action joins the tailnet (`tag:ci`) and calls the Coolify deploy webhook. Hosted on the Hostinger VPS via Coolify, same as gmchr.com.

Secrets (repo > Settings > Secrets > Actions): `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET`, `COOLIFY_TOKEN`, `COOLIFY_WEBHOOK`.

## DNS

The domain is registered at GoDaddy and its DNS stays there. Only the `@` and `www` records point at the VPS. The Google Workspace email records (MX, SPF/DKIM TXT, Google verification) are left untouched.

The blog has moved into this site at `/blog/` (it was on `blog.click2hr.com`, hosted by Miracly). At the DNS switch, point the `blog` record at the VPS too and add `blog.click2hr.com` as a domain in Coolify: `nginx.conf` permanently redirects every old article address to `/blog/<same-path>`. Cancel Miracly only after that redirect is live.

## Open items


- Confirm the contact email (`contact@click2hr.com`).

