// Accessibility checks for the built site (dist/). Run with: npm run build && npm run test:a11y
//
// Every page is opened in a real browser at desktop and phone width and checked with axe-core against
// WCAG 2.0, 2.1 and 2.2 levels A and AA, once as loaded and once with every expandable block open.
// On top of that: no sideways scrolling at 320 px (WCAG 1.4.10) and a working skip link (WCAG 2.4.1).
//
// Set CHROMIUM_PATH to use an installed browser instead of the one Playwright downloads.

import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const dist = resolve('dist');
if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/ is missing. Run "npm run build" first.');
  process.exit(2);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.txt': 'text/plain', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (path.endsWith('/')) path += 'index.html';
  const file = resolve(join(dist, path));
  if (file !== dist && !file.startsWith(dist + sep)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404, { 'content-type': types['.html'] }).end(await readFile(join(dist, '404.html')));
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = `http://127.0.0.1:${server.address().port}`;

/** Every page of the site, as the address it is served at. */
async function pages(dir = dist, prefix = '/') {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    if (entry.isDirectory()) found.push(...(await pages(join(dir, entry.name), `${prefix}${entry.name}/`)));
    else if (entry.name === 'index.html') found.push(prefix);
    else if (entry.name.endsWith('.html')) found.push(prefix + entry.name);
  }
  return found.sort();
}

const viewports = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'phone', width: 390, height: 844 },
];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const problems = [];
const report = (page, where, what) => problems.push({ page, where, what });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const list = await pages();

for (const viewport of viewports) {
  // reduced motion: pages are checked at rest, not halfway through a fade
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const path of list) {
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    for (const state of ['as loaded', 'everything expanded']) {
      if (state === 'everything expanded') {
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
      }
      const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
      for (const v of violations) {
        for (const node of v.nodes) {
          report(path, `${viewport.name}, ${state}`, `${v.id} (${v.impact}): ${v.help}\n      ${node.target.join(' ')}\n      ${node.failureSummary?.replace(/\n\s*/g, ' ')}`);
        }
      }
    }
  }
  await context.close();
}

// WCAG 1.4.10 Reflow: at 320 px nothing may make the page scroll sideways.
{
  const context = await browser.newContext({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const path of list) {
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) report(path, '320 px wide', `reflow: the page scrolls sideways by ${overflow} px`);
  }
  await context.close();
}

// WCAG 2.4.1 Bypass blocks: the first Tab stop is a link that leads to the content.
{
  const context = await browser.newContext({ viewport: viewports[0], reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const path of list) {
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => {
      const el = document.activeElement;
      const hash = el?.getAttribute?.('href') ?? '';
      const box = el?.getBoundingClientRect();
      return {
        isSkipLink: el?.tagName === 'A' && hash.startsWith('#') && !!document.getElementById(hash.slice(1)),
        visible: !!box && box.width > 1 && box.height > 1 && box.bottom > 0 && box.right > 0,
      };
    });
    if (!first.isSkipLink) report(path, 'keyboard', 'skip link: the first Tab stop is not a link to the content');
    else if (!first.visible) report(path, 'keyboard', 'skip link: it is not visible when focused');
  }
  await context.close();
}

await browser.close();
server.close();

if (problems.length === 0) {
  console.log(`Accessibility checks passed: ${list.length} pages, ${viewports.length} widths, WCAG 2.2 A and AA.`);
} else {
  for (const p of problems) console.error(`\n${p.page}  [${p.where}]\n    ${p.what}`);
  console.error(`\n${problems.length} accessibility problem(s) on ${new Set(problems.map((p) => p.page)).size} page(s).`);
  process.exit(1);
}
