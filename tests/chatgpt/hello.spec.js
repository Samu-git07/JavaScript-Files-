const { test } = require('@playwright/test');
test('My first test', async ({ page }) => {
    await page.goto('https://playwright.dev/');
});
