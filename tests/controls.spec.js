
const { test, expect } = require('@playwright/test');

test('interact with form controls', async ({ page }) => {
    await page.goto(
        'https://www.selenium.dev/selenium/web/web-form.html'
    );

    // 1. Select the default checkbox
    const checkbox = page.getByLabel('Default checkbox');
    await checkbox.check();
    await expect(checkbox).toBeChecked();

    // 2. Select the default radio button
    const radio = page.getByLabel('Default radio');
    await radio.check();
    await expect(radio).toBeChecked();

    // 3. Select option Two from the dropdown
    const dropdown = page.locator('select');
    await dropdown.selectOption({ label: 'Two' });
    await expect(dropdown).toHaveValue('2');

    console.log('Checkbox, radio button and dropdown tested!');
});
