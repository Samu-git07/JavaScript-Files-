import {test, expect} from '@playwright/test';

test('Select Drop down ', async ({ page }) => {

   
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    await page.waitForTimeout(5000);

//select by value
    await page.selectOption('//*[@id="dropdown"]',{value:'2'})
    await page.waitForTimeout(5000);

//select by label
    await page.selectOption('//*[@id="dropdown"]',{value:'1'})
    await page.waitForTimeout(5000);  
    
//select by visible text
    await page.selectOption('//*[@id="dropdown"]',{label:'Option 2'})
    await page.waitForTimeout(5000);    

    //select by index
    await page.selectOption('//*[@id="dropdown"]',{index:1})
    await page.waitForTimeout(50000);
});

 

    