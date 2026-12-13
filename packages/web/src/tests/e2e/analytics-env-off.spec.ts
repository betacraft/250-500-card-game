import { expect, test, type Page } from '@playwright/test';

function isLocal(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
  } catch {
    return url.startsWith('data:') || url.startsWith('blob:');
  }
}

async function eventLog(page: Page): Promise<string> {
  return page.evaluate(() => localStorage.getItem('analytics_events') ?? '');
}

test('VITE_ANALYTICS_DEFAULT_ON=false starts off and the toggle still works', async ({ page }) => {
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    if (!isLocal(request.url())) external.push(request.url());
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/settings');
  const toggle = page.getByTestId('analytics-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toContainText('Off');
  expect(await page.evaluate(() => localStorage.getItem('analytics_enabled'))).toBeNull();
  expect(await eventLog(page)).toBe('');
  expect(await page.evaluate(() => document.cookie)).toBe('');
  expect(await page.context().cookies()).toEqual([]);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => eventLog(page)).toContain('session_start');
  expect(await page.evaluate(() => localStorage.getItem('analytics_enabled'))).toBe('1');

  await page.reload();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'true');

  await page.getByTestId('analytics-toggle').click();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'false');
  const frozen = await eventLog(page);
  await page.reload();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => localStorage.getItem('analytics_enabled'))).toBe('0');
  expect(await eventLog(page)).toBe(frozen);
  await page.goto('/');
  expect(await eventLog(page)).toBe(frozen);
  expect(await page.context().cookies()).toEqual([]);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});
