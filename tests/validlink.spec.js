import {test, expect} from '@playwright/test';

test('Broken link and image', async ({ page}) => {

await page.goto('https://demoqa.com/broken');

await page.waitForTimeout(5000)

const validlink =  page.locator("a[href= 'https://demoqa.com']");

const validUrl = await validlink.getAttribute('href');

const validResponse = await page.request.get(validUrl);

console.log('Valid Link status:', validResponse.status())

expect(validResponse.status()).toBe(200)

});