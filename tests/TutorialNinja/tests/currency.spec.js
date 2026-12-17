
const { test, expect } = require('@playwright/test');

test('Verify Euro currency selection', async ({ page }) => {

    await page.goto('https://tutorialsninja.com/demo/');

    // Locate currency dropdown
    const currencyDropdown = page.locator(
        '#form-currency .dropdown-toggle'
    );

    await expect(currencyDropdown).toBeVisible();

    // Open dropdown
    await currencyDropdown.click();

    // Select Euro
    const euroButton = page.locator(
        '#form-currency button[name="EUR"]'
    );

    await expect(euroButton).toBeVisible();

    await euroButton.click();

    console.log('Euro currency selected successfully');

});
