# TTER design system

The brand rules the website is built from. `tokens.json` holds every colour, type style, spacing step and radius; `components/` holds one folder per component with its guidelines (`README.md`) and a standalone preview (`preview.html`), plus the shared stylesheet `components/bundle.css`; `assets/` holds the logo and the motifs.

The site uses these directly: `src/styles/tokens.css` mirrors `tokens.json` and `src/styles/components.css` is a copy of `components/bundle.css`. Change them together.

---

TTER (Teekkaritoiminnan edistämisrahasto, TTE-rahasto) is a fund within Aalto University Student Union that has supported student projects, events and acquisitions since 2006. The brand is orange from edge to edge: one soft orange ground with many small, quiet squiggles spread evenly across it, rounded, slightly lighter sheets that hold the reading content, warm ink text, a soft serif for headings, and a jar of honey with the TTER logo on it. It should feel modern, minimal and soft.

## Voice

- **Use the fund's own words.** Pages carry the text of the fund's current pages, restructured but not rewritten. Do not add taglines, eyebrows, status labels, counts, totals, summaries, step-by-step explainers or any other copy or figures the fund has not published.
- Write plainly and practically, the way the fund's own guidance does: “Avustusta haetaan nettilomakkeella, jonka voi täyttää milloin vain.”
- Address the reader directly (sinä / you / du). A little humour is in character — the fund's own list of things it won't pay for ends with “turhaan krääsään”.
- Sentence case everywhere, headings included. Uppercase only for table headers and footer labels.
- Call the fund **TTER** in running text; spell out *Teekkaritoiminnan edistämisrahasto* once per page at most.
- Every page exists in Finnish, English and Swedish. Finnish is the source. Applicant and project names in grant lists stay as submitted.
- Dates `4.2.–2.3.2026`, money `2 000 €` and `8 000,00` in tables. No emoji.

## Colour

- The ground of every page is `orange`, top to bottom — a lightened TTER orange that is easy on the eyes; the saturated original is kept as `orange-brand` for reference only. Reading content sits on sheets — the same orange made a touch lighter by the slightly translucent `sheet` veil. There is no white or cream page or container.
- All text is `ink`, on sheets and on orange alike. White text on orange fails contrast. There is no muted text colour: make hierarchy with size and weight.
- `squiggle` colours the squiggles and `squiggle-deep` the copy under each one — a step lighter and a step darker than the ground, never white.
- Hairlines are `orange-shade` everywhere. Outlined controls are transparent inside a sheet and filled `orange` directly on the ground.
- There are no cards inside sheets and no white or pale fills anywhere.
- Buttons and controls are `molasses`, a burnt orange a few steps darker than the ground, with `on-molasses` labels on filled buttons; outlined ones have a `molasses-deep` line and `ink` labels — never black or white, which sit apart from the orange. All buttons share this one colour.
- `honey` belongs to the jar and nothing else. `orange-shade` is the hairline between rows. `charcoal` is the logo's own grey — don't set text in it.

## Type

- Headings in `display` (Fraunces, weight 600, SOFT axis at 100): `display-xl` once on the home page, `display-lg` for page titles, `heading-lg` / `heading-md` / `heading-sm` below. Never heavier than 600, never a bold sans for headings.
- Everything else in `sans` (Figtree): `lead` for one intro paragraph, `body` for running text at most `prose-width` wide, `small`, `eyebrow`, `caption`.
- Figures that line up use tabular numerals (`tt-num`).

## Layout

- Reading content sits in **sheets**: rounded containers (`radius-lg`, padding `space-12`) filled with the `sheet` veil, so they read as the ground colour just a touch lighter — enough to set the text apart, no more. The home page has one sheet per section, `space-6` apart; a content page has one sheet for the table of contents and text column together. A sheet is the only container: nothing inside it gets a box of its own. Never one box around the whole page, never square corners, borders, shadows or an opaque white fill on a sheet.
- Only the nav row, the home hero, page titles and the footer sit directly on orange.
- The home hero places the honey jar at the right of the title and text; on tablets it stays at the right of the title alone; on phones it sits above the title, centred.
- One column up to `content-width`; inside a content page's sheet, a 220px table of contents beside a `prose-width` column.
- Navigation is one row in the display serif that stays at the top of the window while the page scrolls: Etusivu, Hae avustusta, Avustuksen nostaminen, Myönnetyt avustukset, Tietoa rahastosta. The logo sits at its left, the FI / EN / SV switcher at its right. The current page is underlined. The row is the ground colour with a short fade beneath it — no dropdowns, no border, no shadow. On phones it collapses behind a borderless three-line icon.
- Rules belong to rows: a hairline between rows, a 2px `ink` rule above a list or table.
- Controls are pills (`radius-pill`). There are no shadows anywhere. A hovered button darkens — filled ones to `molasses-deep`, outlined ones to `orange-shade` — and does not move.
- The footer has no container: it sits on the orange ground, `space-24` below the last sheet, its text aligned with the text inside the sheets, closed by a 2px `ink` rule.
- The fund's forms are outside this site. Every page that concerns a form shows it as a button that goes straight to that one form (FormLinks), at the top and again at the end of the text; a sentence that mentions a form links straight to that form. Never link to a general forms page. The home page is the exception for applying: it links to the apply page, not to the application forms, so applicants read the instructions first.

## Accessibility

- Body text is 17px/28px `ink` on a sheet, at most `prose-width` (about 75 characters) wide. Nothing smaller than 13px, and 13–14px text is always bold.
- Every text pair meets WCAG 2 AA (4.5:1; 3:1 for text 24px and up and for control outlines):

| Pair | Contrast | Used for |
|---|---|---|
| `ink` on a sheet | 7.2:1 (7.5:1 over a squiggle, 7.1:1 over its under-layer) | all reading text |
| `ink` on `orange` | 6.7:1 | nav, hero, page titles, footer |
| `ink` on `squiggle` | 7.6:1 | large text crossing a squiggle |
| `ink` on `squiggle-deep` | 6.3:1 | large text crossing a squiggle's under-layer |
| `on-molasses` on `molasses` | 5.2:1 | primary button, active language |
| `molasses-deep` on `orange` | 3.3:1 | control outlines on the ground (needs 3:1; labels are ink) |
| `molasses-deep` on a sheet | 3.6:1 | control outlines in a sheet (needs 3:1; labels are ink) |

- Paragraphs, lists and tables never sit directly on the squiggles — put them in a sheet.
- State is never colour alone: the current nav item is underlined, links are underlined.
- Keyboard focus is a solid 3px `ink` ring, 3px off the control, on every ground.
- Buttons are 52px tall; the phone menu icon has a 44px target; no target is under 28px.
- Nothing scrolls sideways down to a 320px wide screen: on phones a long button label wraps onto a second line (the button grows taller) and a heading word longer than the line breaks.
- In-page jumps stop below the sticky nav row, never underneath it.
- Every page starts with a skip link to the content; it is hidden until focused.
- Nothing that takes keyboard focus may end up hidden under the sticky nav row.
- The language switcher shows FI / EN / SV and is announced with the language's name ("FI – suomeksi").
- Text in another language than the page is marked with its language. Grant tables are marked Finnish on the English and Swedish pages.
- On the grants page each meeting row is a heading, and every table is named after its meeting.
- A button that leaves the site says so to screen readers.
- The honey jar is decoration and is hidden from screen readers.
- Motion is limited to a short cross-fade between pages and expandable blocks sliding open and closed. Buttons change colour on hover; they do not lift or move. All of it is removed under `prefers-reduced-motion`.

## Motifs

- **Squiggles**: many small, quiet squiggles in `squiggle`, spread evenly over the whole orange ground. Each is one to four very shallow, equal arcs with round ends — nearly straight, with a slight sway —, tilted 50–68°, steeply down to the right; lengths run from a short dash to a gentle S. They are never in rows or columns, but the gap between neighbours stays about the same everywhere. Under every squiggle lies a copy of itself in `squiggle-deep`, shifted 7px right and 9px down, for a little depth. Never white, long, tightly curled, sharp-cornered or bunched up in one part of the page.
- **Honey jar**: the fund as a jar of honey with the TTER logo as its label, after the embroidered TTER patch. Drawn by hand, not machined: soft bowed sides, corners that don't match, a lid slightly askew, a dark line that swells and thins. Warm and familiar — never ruler-straight or perfectly round, never jagged. Once per page at most, on the home page. Never distort the logo.
- The squiggle under page titles is a separator, not decoration: six equal arcs in `ink`, one even 6px weight with round ends, always the same shape and size.
- No honeycomb. Motifs are flat: no gradients, outlines or shadows.

## Logo

- Use `tter-logo.svg` (charcoal) on orange and on honey. `tter-logo-cream.svg` is for an ink ground, should one ever be needed. Never redraw, stretch or recolour it otherwise.
- Minimum height 40px. In the header it stands alone at the left of the nav row.
