import { test, expect } from '../../fixtures/pages';

test.describe('Loogged out testing' , () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('Check sauce title', async ({ page, loginPage}) => {
        await loginPage.goto();
        await expect(page).toHaveTitle('Swag Labs');
    });

    test('Force wrong password error upon login', async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user','not_a_password');
        await loginPage.errorComment('Username and password do not match');
    });
});

test.describe(' Logged in testing Shopping/Cart' , () => {
    test.beforeEach(async ({ page }) => {
        await page.goto ('https://saucedemo.com/inventory.html');
    });

    test('Open inventory while logged in', async ({page, inventoryPage}) => {
        await expect(page).toHaveURL(/inventory\.html/);
        await expect(inventoryPage.pageTitle).toHaveText("Products");
    });

    test('Put backpack in cart', async ({ inventoryPage }) => {
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('Remove bag from cart and see if badge hides', async ({ inventoryPage }) => {
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');
        
        await inventoryPage.removeBackpackFromCart();
        await inventoryPage.expectCartBadgeHidden();
    });

    test('Verify Checkout', async ({ page, inventoryPage, checkoutPage }) => {
        await inventoryPage.addBackpackToCart();
        await inventoryPage.openCart();
        await expect(page).toHaveURL(/cart\.html/);

        await checkoutPage.startCheckout();
        await checkoutPage.fillShippingInfo('John', 'Doe', '60123');
        await checkoutPage.finishOrder();

        await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
    });

    test('Checkout without valid name', async ({ inventoryPage, checkoutPage }) => {
        await inventoryPage.addBackpackToCart();
        await inventoryPage.openCart();
        await checkoutPage.startCheckout();

        await checkoutPage.fillShippingInfo('', 'Doe', '60014');
        await checkoutPage.errorComment('First Name is required');
    })
})