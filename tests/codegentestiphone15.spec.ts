import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 17 Pro'],
});

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('demo');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('demo');
  await page.getByRole('dialog', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome demo');
  await page.getByRole('link', { name: 'Log out' }).click();
});