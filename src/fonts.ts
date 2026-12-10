// The site's two typefaces, declared in a small block of their own that is written into every page.
//
// Why not in the main stylesheet: its file name changes with every deploy. When a visitor moves between
// a page from before a deploy and one from after it, the browser swaps the stylesheet, and fonts declared
// inside it are set up again — for an instant text falls back to a wider font and the nav wraps.
// This block is identical on every page and in every deploy, so it stays put and the fonts stay loaded.
import frauncesLatin from '@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2?url';
import frauncesLatinExt from '@fontsource-variable/fraunces/files/fraunces-latin-ext-full-normal.woff2?url';
import figtreeLatin from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
import figtreeLatinExt from '@fontsource-variable/figtree/files/figtree-latin-ext-wght-normal.woff2?url';

const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const face = (family: string, weight: string, url: string, range: string) =>
  `@font-face{font-family:'${family}';font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) format('woff2-variations');unicode-range:${range}}`;

export const fontCss = [
  face('Fraunces Variable', '100 900', frauncesLatinExt, LATIN_EXT),
  face('Fraunces Variable', '100 900', frauncesLatin, LATIN),
  face('Figtree Variable', '300 900', figtreeLatinExt, LATIN_EXT),
  face('Figtree Variable', '300 900', figtreeLatin, LATIN),
].join('');
