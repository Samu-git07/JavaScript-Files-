
const { test, expect } = require('./fixture');

test('Register User and Delete Account - End to End', async ({ page }) => {

    test.setTimeout(90000);

    // 1. Launch browser and navigate to URL
    await page.goto('https://automationexercise.com/');

    // 2. Verify home page is visible
    await expect(page).toHaveTitle(/Automation Exercise/);

    // 3. Click Signup / Login
    await page.getByRole('link', { name: 'Signup / Login' }).click();

    // 4. Verify New User Signup is visible
    await expect(
        page.getByText('New User Signup!', { exact: true })).toBeVisible();

    // 5. Generate unique user details
    const name = 'Playwright Tester';
    const email = `tester${Date.now()}@gmail.com`;
    const password = 'Test@12345';

    // 6. Enter name and email
    await page.locator('[data-qa="signup-name"]').fill(name);
    await page.locator('[data-qa="signup-email"]').fill(email);

    // 7. Click Signup button
    await page.locator('[data-qa="signup-button"]').click();

    // 8. Verify ENTER ACCOUNT INFORMATION
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();

    // 9. Fill account information

    // Title
    await page.locator('#id_gender1').check();

    // Name and email are prefilled by the application.
    // Password
    await page.locator('[data-qa="password"]').fill(password);

    // Date of birth
    await page.locator('[data-qa="days"]').selectOption('15');
    await page.locator('[data-qa="months"]').selectOption('6');
    await page.locator('[data-qa="years"]').selectOption('1995');

    // 10. Select newsletter checkbox
    await page.locator('#newsletter').check();

    // 11. Select special offers checkbox
    await page.locator('#optin').check();

    // 12. Fill address information
    await page.locator('[data-qa="first_name"]').fill('Playwright');
    await page.locator('[data-qa="last_name"]').fill('Tester');
    await page.locator('[data-qa="company"]').fill('ABC Technologies');
    await page.locator('[data-qa="address"]').fill('123 Main Street');
    await page.locator('[data-qa="address2"]').fill('Apartment 101');

    // Country
    await page.locator('[data-qa="country"]').selectOption('Canada');

    // State, City, Zipcode, Mobile Number
    await page.locator('[data-qa="state"]').fill('Ontario');
    await page.locator('[data-qa="city"]').fill('Mississauga');
    await page.locator('[data-qa="zipcode"]').fill('L5B 3Y4');
    await page.locator('[data-qa="mobile_number"]').fill('4165550123');

    // Step 13: Create Account
await page.locator('[data-qa="create-account"]').click();

/// 14. Verify Account Created
await expect(
    page.getByText('Account Created!', { exact: true })
).toBeVisible();

// 15. Click Continue
await page.getByRole('link', {
    name: 'Continue',
    exact: true
}).click();

// DEBUG: Check current page information
console.log('Current URL:', page.url());

console.log(
    'Current page text:',
    await page.locator('body').innerText()
);

// 16. Verify logged-in username
const loggedInUser = page.getByText(`Logged in as ${name}`, {
    exact: false
});

await expect(loggedInUser).toBeVisible({
    timeout: 15000
});

// 17. Delete Account
await page.getByRole('link', { name: 'Delete Account' }).click();

// 16. Verify logged-in username
await expect(
    page.getByText(`Logged in as ${name}`, { exact: false })
).toBeVisible({ timeout: 15000 });

// 15. Click Continue
await page.getByRole('link', {
    name: 'Continue',
    exact: true
}).click();

// 16. Wait briefly for the page to settle
await page.waitForLoadState('domcontentloaded');

// 17. Delete Account
await page.getByRole('link', { name: 'Delete Account' }).click();

// 17. Print diagnostic information
console.log('Current URL:', page.url());

console.log('Page text:');
console.log(await page.locator('body').innerText());

// 18. Check navigation links
console.log(
    'Signup/Login visible:',
    await page.getByRole('link', {
        name: 'Signup / Login'
    }).isVisible().catch(() => false)
);

console.log(
    'Delete Account visible:',
    await page.getByRole('link', {
        name: 'Delete Account'
    }).isVisible().catch(() => false)
);

// 19. Click Continue
await page.locator('[data-qa="continue-button"]').click();

});
