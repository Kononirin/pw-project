
//@ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Ожидаем, что заголовок "содержит" подстроку.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Нажимаем на ссылку "Начать".
  await page.getByRole('link', { name: 'Get started' }).click();

  // Ожидаем, что на странице есть заголовок с именем "Установка".
  await expect(page.getByRole('heading', { name: 'Installation123456' })).toBeVisible();
});

// test('example test', async ({ page }) => {
//   // "page" принадлежит изолированному контексту браузера, созданному для этого конкретного теста.
// });

// test('another test', async ({ page }) => {
//   // "page" во втором тесте полностью изолирован от первого теста.
// });

// test.describe('navigation', () => {
//   test.beforeEach(async ({ page }) => {
//     // Переходим на начальный URL перед каждым тестом.
//     await page.goto('https://playwright.dev/');
//   });

//   test('main navigation', async ({ page }) => {
//     // Утверждения используют API expect.
//     await expect(page).toHaveURL('https://playwright.dev/');
//   });
// });

// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://demo.playwright.dev/todomvc/');
//   await page.goto('https://demo.playwright.dev/todomvc/#/');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('пункт 1');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('пункт 2');
//   await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
//   await page.getByRole('heading', { name: 'todos' }).click();
//   await expect(page.getByText('пункт 1')).toBeVisible();
//   await page.getByText('пункт 2').click();
//   await page.locator('html').click();
//   await expect(page.locator('body')).toContainText('пункт 2');
// });