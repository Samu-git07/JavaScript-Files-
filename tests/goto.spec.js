
const { test, expect } = require('@playwright/test');

test('open Selenium web form', async ({ page }) => {
    await page.goto(
        'https://www.selenium.dev/selenium/web/web-form.html',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    console.log('Page URL:', page.url());
    console.log('Page title:', await page.title());

    await expect(page.locator('input[name="my-text"]')).toBeVisible();

    await page.pause();
});



test('another website opening', async ({ page }) => {
    await page.goto('https://www.selenium.dev/');
});
