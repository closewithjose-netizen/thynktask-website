# ThynkTask LLC website

Static website for ThynkTask LLC, real estate transaction coordination in
Hampton Roads, Virginia. No build step, no dependencies: the files are served
as they are.

## Pages
- `index.html`: homepage
- `services.html`: services
- `about.html`: about Tahiri Asencio
- `contact.html`: contact form (delivered by FormSubmit to the business inbox)
- `transaction-coordinator-newport-news-va.html`: local SEO page for Newport News
- `thank-you.html`, `404.html` (both `noindex`)
- `robots.txt`, `sitemap.xml`

## Design

Gold + white, Georgia throughout, square corners. The tokens are shared with
the transaction-update email template, so the site and the email read as one
brand.

Shared elements: the 3px gold bar under the header, the panel with a gold left
edge (`.panel`), the stage row with check / dot / circle, the gold progress
bar, the gold button with ink text, and the hairline rules between sections.

Georgia ships on practically every device, so there are no webfonts and
nothing blocks the render.

### Colour tokens

Defined in `:root` in `assets/styles.css`.

| Token | Value | Use |
|---|---|---|
| `--gold` | `#f2c14e` | bars, edges, buttons |
| `--gold-ink` | `#8b6f1f` | gold **text** |
| `--gold-pale` | `#fdf8ec` | highlighted panel background |
| `--ink` | `#1f1b16` | headings |
| `--ink-soft` | `#2e2822` | body copy |
| `--muted` | `#68625a` | secondary text |
| `--light` | `#7a7166` | fine print |
| `--hairline` | `#ece6da` | **decorative** dividers |
| `--edge` | `#a18d6c` | border of inputs and ghost buttons |
| `--warm` | `#faf8f3` | page and footer background |

Two things to know before changing these:

- `--gold` is never used for text: 1.8:1 on white. Gold text uses `--gold-ink`.
- `--hairline` is decorative only. A real control's border (input, ghost
  button) needs 3:1, which is what `--edge` is for.

The site meets WCAG AA. The one deliberate exception is the decorative gold
bar under the header, which carries no information.

## Editing

Styles live in `assets/styles.css`. To add the headshot, save it as
`assets/tahiri-asencio.jpg` and uncomment the `<img>` line inside each
`.portrait` block (`index.html` and `about.html`).

Header and footer are written out in each page, so a change to either has to
be made in all eight HTML files.

## Preview locally

```
python3 -m http.server 4178
```

## Deploying

**`main` is the live site.** The branch is byte-identical to what
thynktask.com serves, so a push to `main` publishes immediately.

Before changing any hosting configuration, confirm where the site is actually
served from: responses come back through Cloudflare (`server: cloudflare`,
and `/services` resolves without the `.html`), while the repo also carries a
`CNAME` file, which is the GitHub Pages convention. `.assetsignore` is a
Cloudflare Workers Assets file. Do not delete `CNAME` or `.assetsignore`
without knowing which one is in play.

## SEO

`SEO.md` has the audit of the previous version, what this redesign fixed, what
still needs a decision (the www redirect, the published address, the Google
Business Profile), and the plan for the per-city and per-service pages.

`CHANGES.md` lists what changed per file relative to the previous version.
