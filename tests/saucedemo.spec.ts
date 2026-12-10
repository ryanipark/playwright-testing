//import { test, expect } from '@playwright/test';
import { test, expect } from '../fixtures/pages';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';



test('Check sauce title', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page).toHaveTitle('Swag Labs');
});

// Standard fixture
test('Login and put backpack in cart', async ({ page }) =>{
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.loginAsStandardUser();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');   
});

// Extended test fixture call 
test('fixture: Login and put backpack in cart', async ({ loginPage, inventoryPage }) =>{
    await loginPage.loginAsStandardUser();
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
})

test("Verify checkout", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.loginAsStandardUser();
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    await checkoutPage.startCheckout();
    await checkoutPage.fillShippingInfo('John', 'Doe', '60123');
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
});

test('Force wrong password error upon login' , async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'not_a_password');
    await loginPage.errorComment("Username and password do not match");
})

test('Checkout with missing info error' , async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);
    
    await loginPage.loginAsStandardUser();
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await checkoutPage.startCheckout();

    await checkoutPage.fillShippingInfo('', 'Tim', '60014');
    await checkoutPage.errorComment('First Name is required');

})

test('Remove bag from cart and see if badge hides' , async ({ page }) =>{
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.loginAsStandardUser();
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeBackpackFromCart();
    await inventoryPage.expectCartBadgeHidden();

})

// Testing simpleState, possibly integrate to rest of tests later
test('Open inventory while logged in', async ({ page, inventoryPage}) =>{
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
})