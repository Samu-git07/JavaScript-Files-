

const { test, expect } = require('@playwright/test');

test('submit the web form successfully', async ({ page }) => {
    // 1. Open the form
    await page.goto(
        'https://www.selenium.dev/selenium/web/web-form.html'
    );

    // 2. Enter text
    await page.getByLabel('Text input').fill('Alex');

    // 3. Enter a password
    await page.getByLabel('Password').fill('Test123');

    // 4. Select an option from the dropdown
    await page.locator('select').selectOption({ label: 'Two' });

    // 5. Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // 6. Verify the success message
    await expect(page.locator('#message')).toHaveText('Received!');

    console.log('Form submitted successfully!');
});
