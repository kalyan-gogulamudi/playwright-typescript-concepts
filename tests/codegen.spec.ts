import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('test');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('345678');
  await page.getByRole('textbox', { name: 'Address:' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).fill('456789');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Sunday' }).check();
  await page.getByLabel('Country:').selectOption('japan');
  await page.getByLabel('Colors:').selectOption('white');
  await page.getByLabel('Sorted List:').selectOption('deer');
  await page.getByLabel('Sorted List:').selectOption('lion');
  await page.locator('#datepicker').click();
  await page.getByRole('link', { name: '10' }).click();
  await page.locator('#txtDate').click();
  await page.locator('#ui-datepicker-div').getByRole('link', { name: '1', exact: true }).click();
  await page.getByPlaceholder('Start Date').fill('2026-12-16');
  await page.getByPlaceholder('End Date').fill('2026-12-16');
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
});