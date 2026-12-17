import {test, expect} from '@playwright/test';

test('Select Drop down ', async ({ page }) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.waitForTimeout(5000);

    await page.locator('xpath = //*[@id="selectMenuContainer"]/div[2]/div').click()

    await page.locator('xpath = //*[@id="react-select-2-option-0"]').click()


});

