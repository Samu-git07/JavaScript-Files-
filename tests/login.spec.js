
const { test, expect } = require('@playwright/test');

test('verify and click Get started link', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Find the link
    const getStartedLink = page.getByRole('link', {
        name: 'Get started'
    });

    // Check that the link is visible
    await expect(getStartedLink).toBeVisible();

    // Click the link
    await getStartedLink.click();

    // Verify that the page navigated to the introduction page
    await expect(page).toHaveURL(/.*intro/);

    console.log('Current URL:', page.url());
});
