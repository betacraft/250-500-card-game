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

test('fresh session records on-device and the settings toggle persists', async ({ page }) => {
  const external: string[] = [];
  const errors: string[] = [];
  page.on('request', (request) => {
    if (!isLocal(request.url())) external.push(request.url());
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect.poll(() => eventLog(page)).toContain('session_start');
  expect(await page.evaluate(() => document.cookie)).toBe('');
  expect(await page.context().cookies()).toEqual([]);

  await page.getByRole('link', { name: 'Settings' }).click();
  const toggle = page.getByTestId('analytics-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toContainText('On');
  await page.screenshot({ path: '/opt/cursor/artifacts/r30-1280-settings-analytics-on.png' });

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.screenshot({ path: '/opt/cursor/artifacts/r30-390-settings-analytics-on.png' });

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(toggle).toContainText('Off');
  expect(await page.evaluate(() => localStorage.getItem('analytics_enabled'))).toBe('0');

  const frozen = await eventLog(page);
  await page.reload();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'false');
  expect(await eventLog(page)).toBe(frozen);

  await page.goto('/play');
  await page.getByRole('button', { name: /^250/ }).click();
  await page.getByLabel('Your name').fill('Ada');
  await page.getByTestId('start-vs-bots').click();
  await expect(page.getByTestId('hand-fan')).toBeVisible();
  expect(await eventLog(page)).toBe(frozen);

  await page.goto('/settings');
  await page.getByTestId('analytics-toggle').click();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => eventLog(page)).not.toBe(frozen);
  expect(await eventLog(page)).toContain('session_start');

  await page.reload();
  await expect(page.getByTestId('analytics-toggle')).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => localStorage.getItem('analytics_enabled'))).toBe('1');
  const resumed = await eventLog(page);
  expect(resumed.length).toBeGreaterThan(frozen.length);
  expect(await page.context().cookies()).toEqual([]);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test('500 table at 390 still shows the felt', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/play?script=reveal');
  await page.getByRole('button', { name: /^500/ }).click();
  await page.getByLabel('Your name').fill('Ada');
  await page.getByTestId('start-vs-bots').click();
  await expect(page.getByTestId('table-status')).toBeVisible();
  await expect(page.getByTestId('hand-fan')).toBeVisible();
  await page.screenshot({ path: '/opt/cursor/artifacts/r30-390-500-gameplay.png' });
  expect(errors).toEqual([]);
});
