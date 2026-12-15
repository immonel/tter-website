# TTER website

Static website of Teekkaritoiminnan edistämisrahasto (TTER), built with [Astro](https://astro.build) and deployed to GitHub Pages. Finnish, English and Swedish.

## Editing content

| What | Where |
| --- | --- |
| Page text | `src/content/pages/<fi\|en\|sv>/<home\|apply\|payout\|about\|accessibility>.md` — plain Markdown; `title` at the top is the page heading |
| Granted grants | `src/data/grants.json` — newest meeting first; add a new meeting at the top |
| Menu labels, page addresses, footer address, email, links to the forms | `src/i18n.ts` |
| Colours, spacing, corner radii | `src/styles/tokens.css` |
| Component and layout styles | `src/styles/components.css`, `src/styles/site.css` |
| Logo and honey jar | `src/assets/` |

Headings marked `##` in a page become its "on this page" list. The application and report forms stay at lomake.ayy.fi and are linked from the text.

## Design system

`design-system/` holds the brand rules the site follows: tokens, component guidelines with previews, the logo and the motifs. Start with `design-system/README.md`.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## Accessibility

```bash
npm run build
npx playwright install chromium   # once
npm run test:a11y
```

`scripts/a11y.mjs` opens every built page in a browser at desktop and phone width and checks it with axe-core against WCAG 2.2 levels A and AA, as loaded and with every expandable block open. It also checks that nothing scrolls sideways at 320 px and that the skip link works. The same checks run on every push and pull request, and the site is not published if they fail.

The accessibility statement (saavutettavuusseloste) is `src/content/pages/<lang>/accessibility.md`, linked from the footer. It is hidden for now: `hiddenPages` in `src/i18n.ts` keeps it from being built and linked; remove it from that list to publish it. Update its date and contents when the site's accessibility changes.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**. The workflow passes the Pages address to the build, so the site works both at `https://<org>.github.io/<repo>/` and on a custom domain.

## Search engines

The site is marked work in progress: every page carries `noindex, nofollow` (`src/layouts/Base.astro`) and `public/robots.txt` disallows crawling. Remove both when the site goes live.

## Re-importing from ayy.fi

`scripts/import_content.py` converted the TTER pages on ayy.fi into the files above. It is only needed if the old pages change before this site replaces them; running it overwrites `src/content/pages` and `src/data/grants.json`.
