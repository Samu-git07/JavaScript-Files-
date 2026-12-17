const {test, expect} = require('@playwright/test');

test('Home page', async ({page})=>{

   await page.goto("https://demoqa.com");
    
    const pageTitle =await page.title();
    console.log('The page title is: ', pageTitle);
    await page.waitForTimeout(3000);
  
  
  await expect(page).toHaveTitle('demosite')

  const pageUrl = page.url();
  console.log('Page Url is ', pageUrl)

  await expect(page).toHaveURL('https://demoqa.com/')

 await page.close();

})