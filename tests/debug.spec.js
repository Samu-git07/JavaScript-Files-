

const { test, expect } = require('@playwright/test');

test('debug a heading locator', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    const heading = page.getByRole('heading', {
        name: 'Playwright'
    });

    // Print how many elements match the locator
    console.log('Matching headings:', await heading.count());

    // Print the actual heading text
    console.log(
        'Heading text:',
        await page.locator('h1').first().innerText()
    );

    // Verify that the heading is visible
    await expect(page.locator('h1').first()).toBeVisible();
});
