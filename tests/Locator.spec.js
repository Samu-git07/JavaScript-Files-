// test/expect are functions 

import {test,expect} from '@playwright/test'

test('Locators', async ({page}) => {

    await page.goto('https://demoblaze.com/');

    console.log('Locator is loaded');

    //click on login button - property

    //await page.locator('id=login2').click()

    // another coding method 

    await page.click("id=login2")

    //provide username - css

    //await page.locator("#loginusername").fill('sam')

    //directly give value 

    await page.fill('#loginusername','pavanol')

    //await page.type('#loginusername','sam')

    await page.fill("input[id='loginpassword']",'test@123')

    //click on login button 

    await page.click('//*[@id="logInModal"]/div/div/div[3]/button[2]')

    //verify logout link presence 
    const logout = await page.locator()

    await expect(logout).toBeVisible();

    await page.close()

    //locate multiple web element 

   //const elements =  await page.$$(locator)




})