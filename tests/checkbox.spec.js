import {test, expect} from '@playwright/test';

test('Select a language on Amazon', async ({ page }) => {

    // Step 1: Open Amazon language preferences
    await page.goto(
        'https://practice.expandtesting.com/checkboxes'
    )
    await page.waitForTimeout(5000);
//checkbox 1

    await page.locator('xpath = /html/body/main/div[3]/div[2]/div/div/div[2]/input').click()
    await page.waitForTimeout(5000);

//checkbox 2 
    await page.locator('xpath = /html/body/main/div[3]/div[2]/div/div/div[3]/input').uncheck()
    await page.waitForTimeout(5000);    


})