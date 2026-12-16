// Tests run against the production build: npm run build && npm test
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { start, stop, openPage, revealAll } from './helpers.mjs';
import { WHATSAPP_NUMBER } from '../src/lib/data.js';

before(start);
after(stop);


test('loads without errors, in en-GB, with SEO and Open Graph', async () => {
  const { page, errors, context } = await openPage('/');
  await revealAll(page);
  assert.equal(await page.getAttribute('html', 'lang'), 'en-GB');
  assert.equal(await page.title(), 'Petopia | Dog Behaviourist & Dog Training in Norwich');
  const desc = await page.getAttribute('meta[name="description"]', 'content');
  assert.match(desc, /dog behaviourist in Norwich/i);
  assert.match(desc, /training/i);
  for (const sel of ['meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:image"]', 'link[rel="icon"]']) {
    assert.ok(await page.$(sel), sel);
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test('sections in the brief order, one h1, 5.0 badge in the hero', async () => {
  const { page, context } = await openPage('/');
  const ids = await page.$$eval('main > section', (els) => els.map((e) => e.id));
  assert.deepEqual(ids, ['top', 'about', 'services', 'why', 'testimonials', 'contact']);
  assert.equal(await page.locator('h1').count(), 1);
  assert.match(await page.locator('h1').innerText(), /calm, confident and understood/i);
  assert.match(await page.locator('#top').innerText(), /5\.0 rated/);
  assert.ok(await page.locator('footer').count());
  await context.close();
});

test('services: three cards, each asking about itself on WhatsApp', async () => {
  const { page, context } = await openPage('/');
  const titles = await page.$$eval('#services ul h3', (els) => els.map((e) => e.textContent.trim()));
  assert.deepEqual(titles, ['Behaviour Consultations', 'Basic Obedience Training', 'Dog Walking with Training']);
  const asks = await page.$$eval('#services a[href*="wa.me"]', (as) => as.map((a) => decodeURIComponent(new URL(a.href).searchParams.get('text'))));
  assert.equal(asks.length, 3);
  titles.forEach((t, i) => assert.ok(asks[i].includes(t), `${t} -> ${asks[i]}`));
  assert.equal(await page.locator('#why li').count(), 4);
  assert.equal(await page.locator('#about ul li').count(), 3);
  await context.close();
});

test('every WhatsApp link uses the one number and opens a new tab', async () => {
  const { page, context } = await openPage('/');
  const links = await page.$$eval('a[href*="wa.me"]', (as) => as.map((a) => ({ href: a.href, target: a.target })));
  assert.ok(links.length >= 7, String(links.length));
  for (const l of links) {
    assert.ok(l.href.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`), l.href);
    assert.equal(l.target, '_blank');
  }
  const contact = await page.locator('#contact').innerText();
  assert.match(contact, /Mon–Fri, 9am–5:30pm/);
  assert.match(contact, /Norwich/);
  await context.close();
});

test('testimonials carousel: arrows, dots, five stars, pauses on hover', async () => {
  const { page, context } = await openPage('/');
  await page.locator('#testimonials').scrollIntoViewIfNeeded();
  const slides = page.locator('#testimonials figure');
  assert.equal(await slides.count(), 3);
  assert.equal(await page.locator('#testimonials figure [aria-label="Rated 5 out of 5"]').count(), 3);
  const visible = () => page.$$eval('#testimonials figure', (els) => els.findIndex((e) => e.getAttribute('aria-hidden') === 'false'));
  assert.equal(await visible(), 0);
  await page.getByRole('button', { name: 'Next review' }).click();
  assert.equal(await visible(), 1);
  await page.getByRole('button', { name: 'Previous review' }).click();
  await page.getByRole('button', { name: 'Previous review' }).click();
  assert.equal(await visible(), 2);
  await page.getByRole('button', { name: 'Show review 1' }).click();
  assert.equal(await visible(), 0);
  // Hovering the carousel stops the autoplay.
  await page.locator('#testimonials [aria-roledescription="carousel"]').hover();
  await page.waitForTimeout(7200);
  assert.equal(await visible(), 0);
  await context.close();
});

test('navbar turns solid on scroll and anchors land below it', async () => {
  const { page, context } = await openPage('/', { width: 1280, height: 800 });
  assert.equal(await page.getAttribute('header', 'data-scrolled'), 'false');
  await page.click('header nav a[href="#services"]');
  await page.waitForTimeout(1500);
  assert.equal(await page.getAttribute('header', 'data-scrolled'), 'true');
  const { top, headerBottom } = await page.evaluate(() => ({
    top: document.querySelector('#services h2').getBoundingClientRect().top,
    headerBottom: document.querySelector('header').getBoundingClientRect().bottom,
  }));
  assert.ok(top >= headerBottom, `h2 at ${top}, header ends at ${headerBottom}`);
  await context.close();
});

test('mobile menu: opens, says its state, closes on Escape and on a link', async () => {
  const { page, context } = await openPage('/', { width: 375, height: 812, hasTouch: true });
  const btn = page.getByRole('button', { name: 'Open menu' });
  assert.equal(await btn.getAttribute('aria-expanded'), 'false');
  await btn.click();
  const menu = page.locator('#mobile-menu');
  await menu.waitFor();
  assert.equal(await page.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await menu.locator('a[href="#contact"]').click();
  await menu.waitFor({ state: 'detached' });
  await page.waitForTimeout(1500);
  const y = await page.evaluate(() => document.querySelector('#contact').getBoundingClientRect().top);
  assert.ok(y < 200, `contact top at ${y}`);
  await context.close();
});

test('no horizontal scroll at 375, 768 and 1280', async () => {
  for (const width of [375, 768, 1280]) {
    const { page, context } = await openPage('/', { width, height: 900 });
    await revealAll(page);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.equal(over, 0, `overflow at ${width}`);
    await context.close();
  }
});

test('reduced motion shows everything without scrolling and stops autoplay', async () => {
  const { page, context } = await openPage('/', { reducedMotion: 'reduce' });
  const hidden = await page.$$eval('main *', (els) => els.filter((e) => getComputedStyle(e).opacity === '0' && !e.closest('[aria-hidden="true"]')).length);
  assert.equal(hidden, 0);
  await page.waitForTimeout(7000);
  const idx = await page.$$eval('#testimonials figure', (els) => els.findIndex((e) => e.getAttribute('aria-hidden') === 'false'));
  assert.equal(idx, 0);
  await context.close();
});

test('photos load, have alt text, and below-the-fold ones are lazy', async () => {
  const { page, context } = await openPage('/');
  await revealAll(page);
  const imgs = await page.$$eval('img', (els) => els.map((i) => ({ src: i.currentSrc, ok: i.naturalWidth > 0, alt: i.alt, loading: i.loading })));
  assert.equal(imgs.length, 4);
  for (const i of imgs) {
    assert.ok(i.ok, i.src);
    assert.ok(i.alt.length > 10, i.src);
  }
  assert.deepEqual(imgs.slice(1).map((i) => i.loading), ['lazy', 'lazy', 'lazy']);
  await context.close();
});

test('service cards scale up on hover', async () => {
  const { page, context } = await openPage('/', { width: 1280, height: 800 });
  const card = page.locator('#services ul > li').first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  await card.hover();
  await page.waitForTimeout(600);
  const m = await card.evaluate((el) => getComputedStyle(el).transform);
  const scale = m.startsWith('matrix(') ? Number(m.slice(7).split(',')[0]) : 1;
  assert.ok(scale > 1.01, `transform ${m}`);
  await context.close();
});

test('open mobile menu makes the page behind it inert', async () => {
  const { page, context } = await openPage('/', { width: 375, height: 812, hasTouch: true });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.locator('#mobile-menu').waitFor();
  assert.equal(await page.getAttribute('main', 'inert'), '');
  await page.keyboard.press('Escape');
  await page.locator('#mobile-menu').waitFor({ state: 'detached' });
  assert.equal(await page.getAttribute('main', 'inert'), null);
  await context.close();
});
