
const { test, expect } = require('@playwright/test');

// TEST CASE 1: getByAltText()
test('Verify product image using AltText', async ({ page }) => {

    await page.goto('https://practicesoftwaretesting.com/');

    const productImage = page.getByAltText('Combination Pliers');

    await expect(productImage).toBeVisible();

});

// TEST CASE 2: getByPlaceholder() and getByRole()
test('Login using built-in locators', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.getByPlaceholder('Username').fill('standard_user');

    // Enter password
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Click login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

});
