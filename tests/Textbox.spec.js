import { test, expect } from '@playwright/test';

test('Textbox Automation', async ({ page }) => {

    await page.goto('https://www.youtube.com');

    await page.waitForTimeout(5000);

    //click the text box 

    await page.locator('xpath = //*[@id="center"]/yt-searchbox/div[1]/div/div/form/input').click();

    // clear the value in the text box
    await page.locator('xpath = //*[@id="center"]/yt-searchbox/div[1]/div/div/form/input').fill('');

    await page.waitForTimeout(5000);

    // enter the value in the text box
    await page.locator('xpath = //*[@id="center"]/yt-searchbox/div[1]/div/div/form/input').fill('playwright');  

     await page.waitForTimeout(5000);
    
     await page.locator('xpath = //*[@id="center"]/yt-searchbox/div[1]/div/div/form/input').fill('');

     await page.waitForTimeout(5000);

    const placeholdervalue = await page.locator('xpath = //*[@id="center"]/yt-searchbox/div[1]/div/div/form/input').getAttribute('placeholder');
    console.log('The placeholder value is: ' + placeholdervalue);

    });

    