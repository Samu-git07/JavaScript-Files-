import{test, expect} from '@playwright/test';

test("GET / products", async ({ request }) => {
    const apiUrl = "https://api.practicesoftwaretesting.com";
    const response = await request.get(apiUrl + "/product")

    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.data.length).toBe(9);
    expect(body.total).toBe(50);
});