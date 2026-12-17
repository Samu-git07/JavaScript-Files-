
//page.getByPlaceholder() to locate an input by placeholder.

const {test, expect} = require('@playwright/test')

test('Build in locators', async({page}) => {

await page.goto('https://www.saucedemo.com/');



await page.getByPlaceholder('Username').fill('standard_user');

await page.getByPlaceholder('Password').fill('secret_sauce');

await page.getByRole('button', {type : 'submit'}).click();

})