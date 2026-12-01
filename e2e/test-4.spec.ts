// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://demo.playwright.dev/todomvc/');
//   await page.goto('https://demo.playwright.dev/todomvc/#/');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('тест кодгена');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
//   await page.getByText('All Active Completed').click();
//   await page.getByRole('link', { name: 'Completed' }).click();
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('проверить');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
//   await page.locator('html').click();
//   await page.getByText('All Active Completed').click();
//   await page.getByRole('link', { name: 'All' }).click();
//   await page.getByText('тест кодгена').click();
//   await page.getByRole('listitem').filter({ hasText: 'тест кодгена' }).getByLabel('Toggle Todo').check();
//   await expect(page.getByText('тест кодгена')).toBeVisible();
//   await page.getByRole('listitem').filter({ hasText: 'тест кодгена' }).getByLabel('Toggle Todo').uncheck();
//   await page.getByText('тест кодгена').click();
//   await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeEmpty();
//   await page.getByText('All Active Completed').click();
//   await expect(page.locator('body')).toMatchAriaSnapshot(`- text: тест кодгена`);
// });