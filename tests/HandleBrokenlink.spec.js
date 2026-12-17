
import { test, expect } from '@playwright/test';

test('Broken Link and Image', async ({ page }) => {

    await page.goto('https://demoqa.com/broken');

    await page.waitForTimeout(3000);

    // Locate the broken link using its text
    const brokenlink = page.getByText('Click Here for Broken Link');

    // Get the href attribute
    const brokenUrl = await brokenlink.getAttribute('href');

    console.log('Broken URL:', brokenUrl);

    // Check whether URL exists
    expect(brokenUrl).not.toBeNull();

    // Send GET request
    const brokenResponse = await page.request.get(brokenUrl);

    console.log('Broken link status:', brokenResponse.status());

    // Verify response status
    expect(brokenResponse.status()).toBeGreaterThanOrEqual(400);

});
