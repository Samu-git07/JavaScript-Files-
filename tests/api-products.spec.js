
const { test, expect } = require('@playwright/test');

test('GET API - Get All Products List', async ({ request }) => {

    // Step 1: Send GET request
    const response = await request.get(
        'https://automationexercise.com/api/productsList'
    );

    // Step 2: Verify HTTP status code
    expect(response.status()).toBe(200);

    // Step 3: Convert response into JSON
    const responseBody = await response.json();

    // Step 4: Print API response
    console.log(responseBody);

    // Step 5: Verify API response code
    expect(responseBody.responseCode).toBe(200);

    // Step 6: Verify products are available
    expect(responseBody.products).toBeDefined();
    expect(Array.isArray(responseBody.products)).toBeTruthy();

    // Step 7: Print total number of products
    console.log('Total Products:', responseBody.products.length);

    // Step 8: Verify product details
    expect(responseBody.products.length).toBeGreaterThan(0);

    console.log('GET API Test Passed Successfully!');
});
