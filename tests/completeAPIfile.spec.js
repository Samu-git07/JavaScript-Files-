
const { test, expect } = require('@playwright/test');

// =====================================================
// PLAYWRIGHT API TESTING - COMPLETE PRACTICE PROGRAM
// =====================================================

test.describe('Complete API Testing Concepts', () => {

    // -------------------------------------------------
    // 1. GET API - Get All Products (Automation Exercise)
    // -------------------------------------------------

    test('01 - GET All Products List', async ({ request }) => {

        const response = await request.get(
            'https://automationexercise.com/api/productsList'
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(Array.isArray(responseBody.products)).toBeTruthy();
        expect(responseBody.products.length).toBeGreaterThan(0);

        console.log('Total Products:', responseBody.products.length);
    });


    // -------------------------------------------------
    // 2. GET API - Get Single Product
    // -------------------------------------------------

    test('02 - GET Single Product', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.id).toBe(1);
        expect(data).toHaveProperty('title');
        expect(data).toHaveProperty('body');
        expect(data).toHaveProperty('userId');

        console.log('Post Title:', data.title);
    });


    // -------------------------------------------------
    // 3. POST API - Create New Record
    // -------------------------------------------------

    test('03 - POST Create New Post', async ({ request }) => {

        const response = await request.post(
            'https://jsonplaceholder.typicode.com/posts',
            {
                data: {
                    title: 'Playwright API Testing',
                    body: 'Learning POST API automation',
                    userId: 1
                }
            }
        );

        expect(response.status()).toBe(201);

        const data = await response.json();

        expect(data.title).toBe('Playwright API Testing');
        expect(data.body).toBe('Learning POST API automation');
        expect(data.userId).toBe(1);
        expect(data.id).toBeDefined();

        console.log('Created Post ID:', data.id);
    });


    // -------------------------------------------------
    // 4. PUT API - Update Entire Record
    // -------------------------------------------------

    test('04 - PUT Update Existing Post', async ({ request }) => {

        const response = await request.put(
            'https://jsonplaceholder.typicode.com/posts/1',
            {
                data: {
                    id: 1,
                    title: 'Updated API Title',
                    body: 'Updated API Description',
                    userId: 1
                }
            }
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.title).toBe('Updated API Title');
        expect(data.body).toBe('Updated API Description');

        console.log('PUT API Update Successful');
    });


    // -------------------------------------------------
    // 5. PATCH API - Update Partial Record
    // -------------------------------------------------

    test('05 - PATCH Update Post Title', async ({ request }) => {

        const response = await request.patch(
            'https://jsonplaceholder.typicode.com/posts/1',
            {
                data: {
                    title: 'Partially Updated Title'
                }
            }
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.title).toBe('Partially Updated Title');

        console.log('PATCH API Update Successful');
    });


    // -------------------------------------------------
    // 6. DELETE API - Delete Record
    // -------------------------------------------------

    test('06 - DELETE Existing Post', async ({ request }) => {

        const response = await request.delete(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        expect(response.status()).toBe(200);

        console.log('DELETE API Successful');
    });


    // -------------------------------------------------
    // 7. STATUS CODE VALIDATION
    // -------------------------------------------------

    test('07 - Verify HTTP Status Code', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();

        console.log('HTTP Status:', response.status());
    });


    // -------------------------------------------------
    // 8. RESPONSE HEADER VALIDATION
    // -------------------------------------------------

    test('08 - Verify Response Headers', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        const headers = response.headers();

        expect(headers['content-type']).toContain('application/json');

        console.log('Content Type:', headers['content-type']);
    });


    // -------------------------------------------------
    // 9. QUERY PARAMETER VALIDATION
    // -------------------------------------------------

    test('09 - GET Using Query Parameters', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts',
            {
                params: {
                    userId: 1
                }
            }
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.length).toBeGreaterThan(0);

        for (const post of data) {
            expect(post.userId).toBe(1);
        }

        console.log('Posts for User 1:', data.length);
    });


    // -------------------------------------------------
    // 10. REQUEST HEADER VALIDATION
    // -------------------------------------------------

    test('10 - Send Custom Request Headers', async ({ request }) => {

        const response = await request.get(
            'https://httpbin.org/headers',
            {
                headers: {
                    'X-Test-Project': 'Playwright',
                    'X-Test-Type': 'API Testing'
                }
            }
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.headers['X-Test-Project']).toBe('Playwright');

        console.log('Custom Request Header Verified');
    });


    // -------------------------------------------------
    // 11. AUTHENTICATION - BEARER TOKEN
    // -------------------------------------------------

    test('11 - Verify Bearer Token Authentication', async ({ request }) => {

        const response = await request.get(
            'https://httpbin.org/bearer',
            {
                headers: {
                    Authorization: 'Bearer my-test-token'
                }
            }
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data.authenticated).toBeTruthy();
        expect(data.token).toBe('my-test-token');

        console.log('Bearer Token Authentication Successful');
    });


    // -------------------------------------------------
    // 12. NEGATIVE TESTING - INVALID URL
    // -------------------------------------------------

    test('12 - Verify 404 Not Found', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/999999'
        );

        expect(response.status()).toBe(404);

        console.log('404 Error Verified');
    });


    // -------------------------------------------------
    // 13. JSON RESPONSE STRUCTURE VALIDATION
    // -------------------------------------------------

    test('13 - Validate JSON Response Properties', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/users/1'
        );

        expect(response.status()).toBe(200);

        const data = await response.json();

        expect(data).toHaveProperty('id');
        expect(data).toHaveProperty('name');
        expect(data).toHaveProperty('email');
        expect(data).toHaveProperty('address');
        expect(data).toHaveProperty('company');

        expect(typeof data.name).toBe('string');
        expect(typeof data.email).toBe('string');

        console.log('JSON Structure Validation Successful');
    });


    // -------------------------------------------------
    // 14. RESPONSE TIME VALIDATION
    // -------------------------------------------------

    test('14 - Measure API Response Time', async ({ request }) => {

        const startTime = Date.now();

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        const endTime = Date.now();

        const responseTime = endTime - startTime;

        expect(response.status()).toBe(200);

        console.log('API Response Time:', responseTime, 'ms');

        // Example performance threshold: 10 seconds
        expect(responseTime).toBeLessThan(10000);
    });


    // -------------------------------------------------
    // 15. ARRAY VALIDATION - LOOP THROUGH DATA
    // -------------------------------------------------

    test('15 - Validate Multiple Records', async ({ request }) => {

        const response = await request.get(
            'https://jsonplaceholder.typicode.com/users'
        );

        expect(response.status()).toBe(200);

        const users = await response.json();

        expect(Array.isArray(users)).toBeTruthy();

        for (const user of users) {

            expect(user.id).toBeDefined();
            expect(user.name).toBeTruthy();
            expect(user.email).toContain('@');

            console.log('User:', user.name);
        }

        console.log('Total Users:', users.length);
    });

});
