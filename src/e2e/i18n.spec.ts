import { test, expect } from '@playwright/test';

test.describe('i18n integration', () => {
  test('should change language when clicking buttons', async ({ page }) => {
    await page.goto('http://localhost:4200');

    await expect(page.locator('h1')).toContainText('Salom');

    await page.click('text=EN');
    await expect(page.locator('h1')).toContainText('Hello');

    await page.click('text=RU');
    await expect(page.locator('h1')).toContainText('Привет');

    await page.reload();
    await expect(page.locator('h1')).toContainText('Привет');
  });
});
