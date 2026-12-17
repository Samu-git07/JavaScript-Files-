import{test, expect} from '@playwright/test';

test('Handle tab and windows', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');
    await page.waitForTimeout(5000);

    const existingPage = context.pages().length()

    page.locator('#messageWindowButton').click()

    await context.waitForEvent('page');
    
    const newTab3 = context.pages().slice(existingPage);

    const Firsttab = newTab3[0];

    await Firsttab.waitForLoadState();

    const tabText1 = await newTab3.locator('#sampleHeading').textContent();
    console.log('New window page text is :',tabText1);
});