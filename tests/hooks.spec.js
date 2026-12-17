import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Flow', () => {

  // Runs once before all tests in this block
  test.beforeAll(async () => {
    console.log('Connecting to the staging database...');
  });

  // Runs before each test (receives fixtures like 'page')
  test.beforeEach(async ({ page }) => {
    // Navigate to base URL and set up initial state
    await page.goto('https://example.com');
    await page.locator('#username').fill('testuser');
    await page.locator('#password').fill('password123');
    await page.locator('#login-button').click();
  });

  // Runs after each test
  test.afterEach(async ({ page }) => {
    console.log(`Finished test: ${test.info().title}`);
    // Clear cookies/localStorage to ensure complete test isolation
    await page.context().clearCookies();
  });

  // Runs once after all tests in this block complete
  test.afterAll(async () => {
    console.log('Disconnecting from the database.');
  });

  // Actual Test Cases
  test('Add item to cart', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('.add-to-cart').first().click();
    await expect(page.locator('.cart-count')).hasText('1');
  });

  test('View profile settings', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page.locator('h1')).hasText('Account Settings');
  });
});
