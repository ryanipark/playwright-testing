import { Page, Locator , expect } from  '@playwright/test';

export class InventoryPage{

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly addBackpackButton: Locator;
    readonly removeBackPackButton: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;


    constructor(page: Page){
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeBackPackButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addBackpackToCart(){
        await this.addBackpackButton.click();
    }

    async removeBackpackFromCart(){
        await this.removeBackPackButton.click();
    }

    async expectCartBadgeHidden(){
        await expect(this.cartBadge).toBeHidden();
    }

    async openCart() {
        await this.cartLink.click();
    }
}