const {test, expect } = require('@playwright/test');

 test("verify my first file", async ({ page }) => {
    await page.goto("https://playwright.dev/");
 
    await expect(page).toHaveTitle(/Playwright/);
});