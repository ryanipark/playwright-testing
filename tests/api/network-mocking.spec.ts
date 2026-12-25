import { test, expect } from '@playwright/test';

test.describe('Network mocking and API failure simulation' , () => {
    test('simulates a 500 error response without page errors', async ({ page }) => {
        const pageErrors: Error[] = [];
        page.on('pageerror', (err) => pageErrors.push(err));

        await page.route('**/api/users**' , async (route) => {
            await route.fulfill({
                status: 500,
                contentType: 'application/json',
                body: JSON.stringify({ error: 'Internal Server Error'}),
            });
        });

        await page.goto('https://reqres.in');

        const result = await page.evaluate(async () => {
            const res = await fetch('https://reqres.in/api/users?page=2');
            return { status: res.status, body: await res.json() };
        });

        expect(result.status).toBe(500);
        expect(result.body).toEqual({ error: 'Internal Server Error'});
        expect(pageErrors).toHaveLength(0);
    });

    test('simulates an empty JSON payload response', async ({ page }) => {
        await page.route('**/api/users**', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({ page: 2, data: []}),
            });
        });

        await page.goto('https://reqres.in');

        const result = await page.evaluate(async () => {
            const res = await fetch('https://reqres.in/api/users?page=2');
            return res.json();
        });

        expect(result.data).toEqual([]);
    });
})