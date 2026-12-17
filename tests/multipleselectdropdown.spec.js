import {test, expect } from '@playwright/test';

test("Select Multiple Drop down ", async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.waitForTimeout(5000);    

    await page.locator('xpath = //*[@id="selectMenuContainer"]/div[7]/div/div/div/div[1]/div[2]').click()
    await page.keyboard.type('Green');
    await page.keyboard.press('Enter');



    
});