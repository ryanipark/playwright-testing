import { Page, Locator } from  '@playwright/test';

export class InventoryPage{

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly addBackpackButton: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;


    constructor(page: Page){
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addBackpackToCart(){
        await this.addBackpackButton.click();
    }

    async openCart() {
        await this.cartLink.click();
    }



}