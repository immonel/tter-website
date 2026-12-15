// Languages, page addresses and the few interface words that are not part of the page content.

export const languages = ['fi', 'en', 'sv'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'fi';

// Every page of the site. The accessibility statement is linked from the footer only; the rest form the menu.
export const pageKeys = ['home', 'apply', 'payout', 'grants', 'about', 'accessibility'] as const;
export type PageKey = (typeof pageKeys)[number];
// Pages that exist as content but are not published yet: no address is built for them and nothing links to them.
// Remove a page from this list to publish it.
export const hiddenPages: readonly PageKey[] = ['accessibility'];
export const navKeys = ['home', 'apply', 'payout', 'grants', 'about'] as const satisfies readonly PageKey[];

// Address of each page in each language. Finnish lives at the root, English under /en/, Swedish under /sv/.
export const slugs: Record<PageKey, Record<Lang, string>> = {
  home: { fi: '', en: '', sv: '' },
  apply: { fi: 'hae-avustusta', en: 'apply-for-a-grant', sv: 'sok-bidrag' },
  payout: { fi: 'avustuksen-nostaminen', en: 'receiving-the-grant', sv: 'att-lyfta-bidrag' },
  grants: { fi: 'myonnetyt-avustukset', en: 'awarded-grants', sv: 'beviljade-bidrag' },
  about: { fi: 'tietoa-rahastosta', en: 'information-about-the-fund', sv: 'information-om-fonden' },
  accessibility: { fi: 'saavutettavuusseloste', en: 'accessibility-statement', sv: 'tillganglighetsutlatande' },
};

export const ui = {
  fi: {
    siteName: 'TTER',
    nav: { home: 'Etusivu', apply: 'Hae avustusta', payout: 'Avustuksen nostaminen', grants: 'Myönnetyt avustukset', about: 'Tietoa rahastosta', accessibility: 'Saavutettavuusseloste' },
    menu: 'Valikko',
    skip: 'Siirry sisältöön',
    external: 'avautuu toisella sivustolla',
    forms: 'Lomakkeet',
    mainNav: 'Päävalikko',
    language: 'Kieli',
    onThisPage: 'Tällä sivulla',
    meeting: 'Kokous',
    table: { applicant: 'Avustuksen hakija', purpose: 'Avustettava kohde', amount: 'Avustussumma (€)' },
    address: ['TTER / AYY', 'PL 69', '02151 Espoo'],
    notFound: 'Sivua ei löytynyt',
  },
  en: {
    siteName: 'TTE Fund',
    nav: { home: 'Home', apply: 'Apply for a grant', payout: 'Receiving the grant', grants: 'Awarded grants', about: 'Information about the fund', accessibility: 'Accessibility statement' },
    menu: 'Menu',
    skip: 'Skip to content',
    external: 'opens on another site',
    forms: 'Forms',
    mainNav: 'Main navigation',
    language: 'Language',
    onThisPage: 'On this page',
    meeting: 'Meeting',
    table: { applicant: 'Applicant', purpose: 'Purpose', amount: 'Grant (€)' },
    address: ['TTE Fund / AYY', 'PL 69', '02151 Espoo'],
    notFound: 'Page not found',
  },
  sv: {
    siteName: 'TTER',
    nav: { home: 'Hem', apply: 'Sök bidrag', payout: 'Att lyfta bidrag', grants: 'Beviljade bidrag', about: 'Information om fonden', accessibility: 'Tillgänglighetsutlåtande' },
    menu: 'Meny',
    skip: 'Hoppa till innehållet',
    external: 'öppnas på en annan webbplats',
    forms: 'Blanketter',
    mainNav: 'Huvudmeny',
    language: 'Språk',
    onThisPage: 'På den här sidan',
    meeting: 'Möte',
    table: { applicant: 'Sökande', purpose: 'Ändamål', amount: 'Bidrag (€)' },
    address: ['TTER / AUS', 'PB 69', '02151 Esbo'],
    notFound: 'Sidan hittades inte',
  },
} as const;

// The fund's forms. The two application forms are named as on AYY's forms page (ayy.fi/fi/lomake).
export const forms = {
  continuous: {
    url: 'https://opnform.com/forms/jatkuva-haku-the-continuous-application-period-h00hig',
    label: { fi: 'Jatkuva haku', en: 'The continuous application period', sv: 'Kontinuerlig ansökan' },
  },
  round: {
    url: 'https://opnform.com/forms/hakukierros-application-round-fatqwz',
    label: { fi: 'Hakukierros', en: 'Application round', sv: 'Ansökningsomgång' },
  },
  payout: {
    url: 'https://opnform.com/forms/nostettavan-avustuksen-tiedot-9ztzc7',
    // This address is also written out in the payout pages' text (src/content/pages/*/payout.md): change both together.
    // The form you fill in after the project: it takes the final report and the payment details.
    // (AYY's forms page calls it "Nostettavan avustuksen tiedot"; named here by what it is for.)
    label: { fi: 'Loppuraportti ja avustuksen nosto', en: 'Final report and grant payout', sv: 'Slutrapport och lyft av bidrag' },
  },
} as const;
export type FormKey = keyof typeof forms;
// Which forms each page offers. Text in the pages links to them with (#lomakkeet).
export const pageForms: Partial<Record<PageKey, FormKey[]>> = {
  // Home does not link to the application forms directly: it sends applicants to the instructions page first.
  home: ['payout'],
  apply: ['continuous', 'round'],
  payout: ['payout'],
};

// How each language is announced by a screen reader in the language switcher (the visible text stays FI / EN / SV).
export const languageNames: Record<Lang, string> = { fi: 'FI – suomeksi', en: 'EN – in English', sv: 'SV – på svenska' };

export const email = 'tter@ayy.fi';

/** Link to a page in a language, respecting the base path the site is served from. */
export function href(lang: Lang, key: PageKey): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const slug = slugs[key][lang];
  return `${base}${prefix}/${slug ? slug + '/' : ''}`;
}
