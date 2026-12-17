
const { test, expect } = require('@playwright/test');

test('verify example website', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveURL('https://example.com/');
    await expect(page).toHaveScreenshot('landing.png');

    await expect(
        page.getByRole('heading', { name: 'Example Domain' })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'More information...' })
    ).toBeVisible();
});
