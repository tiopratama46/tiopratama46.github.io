// @ts-check
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('shows name, role and intro', async ({ page }) => {
  await expect(page).toHaveTitle(/Tio Pratama Agung/);
  await expect(page.getByTestId('name')).toHaveText('Tio Pratama Agung');
  await expect(page.getByTestId('intro')).toContainText('9+ years');
});

test('profile photo loads', async ({ page }) => {
  const photo = page.getByTestId('photo');
  await expect(photo).toBeVisible();
  const loaded = await photo.evaluate((img) => img.complete && img.naturalWidth > 0);
  expect(loaded).toBe(true);
});

test('CV is downloadable', async ({ page, request }) => {
  const href = await page.getByTestId('download-cv').getAttribute('href');
  const res = await request.get(href);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('pdf');
});

test('all sections are present', async ({ page }) => {
  for (const id of ['skills', 'experience', 'contact']) {
    await expect(page.getByTestId(id)).toBeAttached();
  }
  await expect(page.locator('.job')).toHaveCount(6);
});

test('contact links point to the right places', async ({ page }) => {
  await expect(page.getByTestId('email')).toHaveAttribute('href', /^mailto:tioagung92@gmail\.com/);
  await expect(page.getByTestId('linkedin')).toHaveAttribute('href', /linkedin\.com\/in\/tio-pratama-agung/);
  await expect(page.getByTestId('github')).toHaveAttribute('href', /github\.com\/tiopratama46/);
});

test('dark mode toggle switches theme', async ({ page }) => {
  const html = page.locator('html');
  const before = await html.getAttribute('data-theme');
  await page.getByTestId('theme-toggle').click();
  await expect(html).not.toHaveAttribute('data-theme', before ?? '');
});

test('no broken local links or assets', async ({ page, request }) => {
  const urls = await page.$$eval('a[href], img[src]', (els) =>
    els.map((el) => el.getAttribute('href') || el.getAttribute('src'))
  );
  const local = urls.filter((u) => u && !u.startsWith('http') && !u.startsWith('mailto:') && !u.startsWith('#'));
  for (const u of local) {
    const res = await request.get(u);
    expect(res.status(), `${u} should load`).toBe(200);
  }
});

test('no console errors', async ({ page }) => {
  const errors = [];
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
  await page.reload();
  expect(errors).toEqual([]);
});

test('clicking a pipeline job shows its log', async ({ page }) => {
  await expect(page.locator('#job-ideku')).toBeVisible();
  await page.locator('.node[data-job="bukalapak"]').click();
  await expect(page.locator('#job-bukalapak')).toBeVisible();
  await expect(page.locator('#job-ideku')).toBeHidden();
  await expect(page.locator('.node[data-job="bukalapak"]')).toHaveAttribute('aria-pressed', 'true');
});

test('"view all logs" shows every job', async ({ page }) => {
  await page.locator('#toggleAll').click();
  for (const id of ['ideku', 'koltiva', 'ilcs', 'ruparupa', 'bukalapak', 'dam']) {
    await expect(page.locator(`#job-${id}`)).toBeVisible();
  }
});

test('copy email button copies the address', async ({ page, context, browserName }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.getByTestId('copy-email').click();
  await expect(page.getByTestId('copy-email')).toContainText('Copied!');
});

test('CV download link appears only once', async ({ page }) => {
  await expect(page.locator('a[href$="Tio-Pratama-Agung-CV.pdf"]')).toHaveCount(1);
});
