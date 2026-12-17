
import {test, expect} from '@playwright/test';

test('Select a language on Amazon', async ({ page }) => {

    // Step 1: Open Amazon language preferences
    await page.goto(
        'https://www.saucedemo.com/inventory.html'
    );

    // Step 2: Wait for the page to load
    await page.waitForTimeout(5000);

    await page.locator('xpath=//*[@id="add-to-cart-sauce-labs-backpack"]').click();
    await page.waitForTimeout(5000);

});
