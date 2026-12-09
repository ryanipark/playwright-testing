import { test, expect } from '@playwright/test';

// Remove repetition in tests
async function loginAsStandardUser(page: Page) {
  await page.goto("https://www.saucedemo.com/");
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
}

test('Check sauce title' , async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');

});

test('Login a user' , async ({ page }) => {

    await loginAsStandardUser(page);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator(".title")).toHaveText("Products");

})

test('Add the backpack to cart' , async ({ page }) => {
    await loginAsStandardUser(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1");

})

test('Verify backpack was even added' , async ({ page }) => {
    await loginAsStandardUser(page);

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
        "Sauce Labs Backpack");
});

test("Verify checkout", async ({ page }) => {
  await loginAsStandardUser(page);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill("Alex");
  await page.locator('[data-test="lastName"]').fill("Taylor");
  await page.locator('[data-test="postalCode"]').fill("60102");
  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await page.locator('[data-test="finish"]').click();

  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.locator('[data-test="complete-header"]')).toHaveText(
    "Thank you for your order!");
});