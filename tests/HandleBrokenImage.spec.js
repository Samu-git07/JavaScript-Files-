
import { test, expect } from '@playwright/test';

test('Broken Image', async ({ page }) => {

    await page.goto('https://demoqa.com/broken');

    console.log('Navigated to broken image page');

    await page.waitForTimeout(3000);

    // Locate the image
    const BrokenImagepage = page.locator('img[src="/images/Toolsqa_1.jpg"]');

    console.log('Located the image');

    // Check whether image is broken
    const isBroken = await BrokenImagepage.evaluate(img => {

        console.log('Image natural Width:', img.naturalWidth);

        return img.naturalWidth === 0;

    });

    if (isBroken) {

        console.log('Image is Broken');

    } else {

        console.log('Image loaded');

    }

    expect(isBroken).toBeTruthy();

});
