# click2hr.com — instructions for Claude

This repo is the live website click2hr.com (Click2HR). The main editor is Danielle Leenders. She is not technical: speak plainly, no git or code jargon unless she asks.

## The one rule for Claude: preview, approve, then publish

Every push to `main` goes live within about a minute (GitHub Action → Coolify). So for every change:

1. **Understand.** Restate the change in one or two sentences. If it is unclear, ask one question.
2. **Edit locally only.** Make the change in your working copy. Do not commit or push yet.
3. **Preview.** Run `npm run preview` (a build with relative links, written to `_preview/`), then show Danielle what it will look like: publish the whole `_preview/` folder (all `.html`, `css/`, `js/` and `assets/` files) as a private preview artifact. Never publish `_site/` as a preview: its links start at the top of the domain and break in the preview viewer. Also give a short list of exactly what changed (old text → new text).
4. **Wait for explicit approval.** Only proceed when she clearly says yes ("approve", "go ahead", "publish"). Anything else — silence, "looks nice", a question, a new request — is not approval. If she asks for tweaks, update the preview and ask again.
5. **Publish.** Commit with a plain-English message describing the change, push to `main`, and tell her it will be live in about a minute.
6. **Undo on request.** If she wants a change reversed, revert that commit (preview first, same approval rule).

Never push to `main` without step 4. Never force-push or rewrite history.

(Other assistants such as Codex follow `AGENTS.md`, which uses pull requests instead. The site structure and style rules below are shared.)

@AGENTS.md
