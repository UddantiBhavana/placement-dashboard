import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';

const server = await preview({ preview: { port: 4173 } });
const url = 'http://localhost:4173';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
const shot = (n) => page.screenshot({ path: `screenshots/${n}.png`, fullPage: true });
const go = (name) => page.getByRole('link', { name, exact: true }).click();
const text = (id) => page.getByTestId(id).textContent();
const pass = (m) => console.log('PASS', m);

try {
  await page.goto(url);
  assert.equal(await text('total'), '3'); await shot('overview');
  await go('Applications');
  await page.getByRole('button', { name: 'Add application' }).click();
  assert.ok(await page.getByRole('alert').isVisible());
  await page.getByLabel('Company').fill('   ');
  await page.getByLabel('Role').fill('Tester');
  await page.getByRole('button', { name: 'Add application' }).click();
  assert.equal(await page.locator('li').count(), 3); pass('empty and blank input rejected');

  await page.getByLabel('Company').fill('TCS');
  await page.getByRole('button', { name: 'Add application' }).click();
  const ids = await page.evaluate(() => JSON.parse(localStorage.getItem('placement-applications')).map((a) => a.id));
  assert.equal(new Set(ids).size, 4); pass('duplicate company gets a distinct ID');

  await page.getByLabel('Status for TCS, Tester').selectOption('Selected');
  assert.equal(await page.getByLabel('Status for TCS, Developer').inputValue(), 'Interview');
  await go('Overview');
  assert.equal(await text('total'), '4'); assert.equal(await text('selected'), '2');
  pass('status update changes one item and counts across routes');

  await go('Applications');
  await page.getByLabel('Show status').selectOption('Interview');
  await go('Profile'); await shot('profile');
  await page.goBack(); assert.match(page.url(), /applications$/);
  assert.equal(await page.locator('li').count(), 1);
  await page.goForward(); assert.match(page.url(), /profile$/);
  pass('back/forward work and filter is kept');

  await go('Applications'); await page.getByRole('heading', { name: 'Applications' }).waitFor();
  await page.getByLabel('Company').fill('Zoho');
  await page.getByLabel('Role').fill('Intern');
  await page.getByRole('button', { name: 'Add application' }).click();
  await page.getByLabel('Show status').selectOption('All');
  assert.equal(await page.locator('li').count(), 5); pass('form and filter work after route changes'); await shot('applications');

  await page.reload(); assert.equal(await page.locator('li').count(), 5); pass('data persists on reload');
  await page.goto(`${url}/nope`);
  await page.getByRole('heading', { name: 'Page not found' }).waitFor();
  await shot('not-found'); pass('not-found route');
} finally {
  await browser.close();
  await server.close();
}