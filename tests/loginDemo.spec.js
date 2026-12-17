import {test, expect} from '@playwright/test';
test('Login Demo', async({page})=>{
    const testUser= `testUser_123`;
    const testPassword='testPassword!';
    await page.goto('https://demoblaze.com/');
    await expect(page.getByRole('heading',{name:'STORE'})).toBeVisible();

    const signUp= page.locator('#signInModalLabel');
     await expect(signUp).toBeVisible();

     
    await page.getByRole('link',{name:'Sign up'}).click();
    await signUp.locator('#sign-username').fill(testUser);
    await signUp.locator('#sign-password').fill(testPassword);

    const dialogPromise= page.waitForEvent('dialog');
    await signUp.getByRole('button',{name:'Sign up'}).click();
    await expect(dialog.message()).toBe('Sign up successful.');
    await dialog.accept();



    
});