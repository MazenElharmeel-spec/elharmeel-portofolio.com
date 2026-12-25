const { test, expect } = require('@playwright/test');

test('home page loads with expected title and sections', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('Mazen Elharmeel — Forward Deployed Engineer');
  for (const id of ['work', 'services', 'process', 'about', 'stack', 'contact'])
    await expect(page.locator('#' + id)).toBeAttached();
});

test('navigation links jump to the right sections', async ({ page }) => {
  await page.goto('./');
  const nav = page.locator('nav');
  for (const href of await nav.locator('a[href^="#"]').all()) {
    const target = await href.getAttribute('href');
    await expect(page.locator(target)).toBeAttached();
  }
  for (const id of ['work', 'contact']) {
    const link = nav.locator('a[href="#' + id + '"]');
    if (!(await link.isVisible())) {
      await page.setViewportSize({ width: 1440, height: 900 });
    }
    await link.click();
    await expect(page).toHaveURL(new RegExp('#' + id + '$'));
    await expect(page.locator('#' + id)).toBeInViewport();
  }
});

test('language toggle switches to Arabic and persists', async ({ page }) => {
  await page.goto('./');
  await page.locator('#language-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#language-toggle')).toHaveText('English');
  const title = await page.title();
  await expect(page.locator('[data-i18n="nav.contact"]').first()).not.toHaveText('Contact');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page).toHaveTitle(title);
});

test('theme toggle switches light and dark', async ({ page }) => {
  await page.goto('./');
  const root = page.locator('html');
  const button = page.locator('#theme-toggle');
  await button.click();
  const first = await root.getAttribute('data-theme');
  const color = () => page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor);
  const firstColor = await color();
  await button.click();
  await expect(root).toHaveAttribute('data-theme', first === 'dark' ? 'light' : 'dark');
  expect(await color()).not.toBe(firstColor);
});

test('contact section shows email and profile links', async ({ page }) => {
  await page.goto('./');
  const contact = page.locator('#contact');
  await expect(contact.locator('a[href="mailto:mazen.elharmeel.ai@gmail.com"]')).toBeAttached();
  await expect(contact.locator('a[href^="mailto:mazen.elharmeel.ai@gmail.com?"]')).toBeAttached();
  await expect(contact.locator('a[href="https://linkedin.com/in/mazen-elharmeel-6a01112b9"]')).toBeAttached();
  await expect(contact.locator('a[href="https://github.com/MazenElharmeel-spec"]')).toBeAttached();
});
