import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('completes SauceDemo login when image asset is aborted', async ({ page }) => {
    await page.route('**/*.{png,jpg,jpeg}', (route) => route.abort());

    const loginPage = new LoginPage(page);
    await loginPage.loginAsStandardUser();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
});