// tests/debug-currency.spec.js
const { test } = require('@playwright/test');

test('debug currency selector', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo/');

  const currencyForms = await page.locator(
    "//form[contains(@id,'currency')]"
  ).count();

  const currencyButtons = await page.locator(
    "//form[contains(@id,'currency')]//button"
  ).count();

  console.log('Currency forms found:', currencyForms);
  console.log('Currency buttons found:', currencyButtons);

  const buttonHtml = await page.locator(
    "//form[contains(@id,'currency')]//button"
  ).first().evaluate((element) => element.outerHTML);

  console.log('First currency button HTML:', buttonHtml);
});