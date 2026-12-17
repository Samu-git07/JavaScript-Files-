import {test, expect} from '@playwright/test'

test("Login user" , async ({page}) => {

    await page.goto("https://automationexercise.com/")

    console.log('Demo page opened')

    await expect(page).toHaveTitle('automationexercise')

    await page.getByRole('link', { name: 'Signup / Login' }).click();

    await expect(page.getByText('Login user', {exact: true}).toBeVisible());

    





})