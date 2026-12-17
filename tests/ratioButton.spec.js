
import {test, expect} from '@playwright/test';

test('Radio Button Automation', async ({ page }) => {

    await page.goto('https://www.amazon.com/customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=topnav_lang_ais') 
    await page.waitForTimeout(5000);
  

//click if the radio button is selected
    await page.locator('xpath=/html/body/div[1]/div[1]/div/form/div[1]/div[1]/div[8]/div/label/i').click();
    await page.waitForTimeout(5000);

//information message the radio button is selected or not selected
    const isRadioSelected = await page.locator('xpath=/html/body/div[1]/div[1]/div/form/div[1]/div[1]/div[2]/div/label/i').isChecked();    
    console.log(`Radio button is selected: ${isRadioSelected}`);
//check if the radio button is selected
    await page.locator('xpath=/html/body/div[1]/div[1]/div/form/div[1]/div[1]/div[2]/div/label/i').check();
    await page.waitForTimeout(5000);

    const isRadioSelectedAfterCheck = await page.locator('xpath=/html/body/div[1]/div[1]/div/form/div[1]/div[1]/div[2]/div/label/i').isChecked();
    console.log(`Radio button is selected after check: ${isRadioSelectedAfterCheck}`);
})

