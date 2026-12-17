import{test,expect} from '@playwright/test';
//page- page is representing the current browser tab

//context - represents the browser context and is used to handle multiple tabs or windows 
//context.waitForEvent('page') - wait for a new tab or window to open 

// page.locator(#tab).click - clicks the new tab button 

// promise.all() - ensures both actions happen at the same time 


test('Handle tab and windows', async ({ page, context }) => {
    await page.goto('https://demoqa.com/browser-windows');
    await page.waitForTimeout(5000);


    const [newTab] = await Promise.all([

        context.waitForEvent('page'),
        page.locator('#windowButton').click()
     //page.locator("#tabButton").click()

    ])

     const [newTab1] = await Promise.all([

        context.waitForEvent('page'),
        //page.locator('#windowButton').click()
       page.locator("#tabButton").click()

    ])

    const [newTab2] = await Promise.all([

        context.waitForEvent('page'),
        page.locator('#messageWindowButton').click()
    ])


    await newTab2.waitForLoadState();

    const tabText = await newTab.locator('#sampleHeading').textContent();
    console.log('New tab Text:', tabText);  
    
    expect(tabText).toBe('This is a sample page')

    const tabText1 = await newTab1.locator('#sampleHeading').textContent();
    console.log('New window page text is :',tabText1);

    const tabText2 = await newTab2.locator('body').textContent();
    console.log('This is new window message:',tabText2)



// another method to click the New tab 
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("xpath = //button[@id='windowButton']").click()
    ]);

});