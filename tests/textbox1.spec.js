import {test, expect} from '@playwright/test';

test('Text box checking test case', async ({page}) => { 

  await page.goto('https://demoqa.com/text-box');

  await page.waitForTimeout(3000);

  await page.getByPlaceholder('Full name').fill('john');

  console.log("Full name filled successfully");

  await page.getByPlaceholder("name@example.com").fill('john@gmail.com');

  console.log('Email updated');

  await page.getByRole('button', {name:'submit'}).click();

  await expect(page.locator('#name')).toContainText('john');


});