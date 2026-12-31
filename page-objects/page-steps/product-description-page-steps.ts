import { expect, Locator } from "@playwright/test";
import productDescriptionPage from "../page-elements/product-description-page-elements.json" with { type: "json" };
import { BasePageSteps } from "./base-page-steps.ts";

const maxAddToCartAttempts = 3;
const networkErrorPattern = /network error|nativebridge error/i;

// This class will contain all the common methods or step definitions related to the product description page of the application.
export class ProductDescriptionPageSteps extends BasePageSteps {
    
    protected override getPageReadyLocator(): string {
        return productDescriptionPage.productTitle;
    }

    // Method to verify product description page is displayed or not
    async verifyProductDescriptionPageIsDisplayed(expectedItemName: string): Promise<void> {
        await this.waitForPageLoad();
        await this.verifyPageIsReady();

        // Expand truncated product title if a "more" link is displayed inside h1
        await this.web.clickUntilHidden(productDescriptionPage.moreLink, "xpath");

        await this.web.verifyElementContainsText(
            productDescriptionPage.productTitle,
            "xpath",
            expectedItemName,
        );
    }

    async addToCartAndOpenCart(
        cartLabel: string,
        expectedItemName: string,
    ): Promise<void> {
        const productUrl = this.page.url();
        const cartLink = (
            await this.web.findElement(/^Cart/, "getByRole", "link")
        ).first();
        await expect(cartLink).toBeVisible();
        const cartHref = await cartLink.getAttribute("href");
        if (!cartHref) {
            throw new Error("The cart link does not have a destination URL.");
        }
        const cartUrl = new URL(cartHref, productUrl).toString();
        const networkError = (
            await this.web.findElement(networkErrorPattern, "getByText")
        ).first();

        for (let attempt = 1; attempt <= maxAddToCartAttempts; attempt++) {
            if (attempt > 1) {
                await this.page.goto(productUrl);
                const title = await this.web.findElement(
                    productDescriptionPage.productTitle,
                    "xpath",
                );
                await expect(title).toBeVisible();
            }

            const textAddButton = (
                await this.web.findElement(
                    "Add to cart",
                    "getByText",
                    undefined,
                    { exact: true },
                )
            ).filter({ visible: true }).first();
            const iconAddButton = (
                await this.web.findElement(
                    productDescriptionPage.addToCartIconButton,
                    "css",
                )
            ).first();
            const iconAddButtonByStructure = (
                await this.web.findElement(
                    productDescriptionPage.addToCartIconXPath,
                    "xpath",
                )
            ).first();

            await expect.poll(async () =>
                (await textAddButton.isVisible()) ||
                (await iconAddButton.isVisible()) ||
                (await iconAddButtonByStructure.isVisible()),
            ).toBe(true);

            if (await textAddButton.isVisible()) {
                await textAddButton.click();
                const goToCart = (
                    await this.web.findElement(cartLabel, "getByText", undefined, {
                        exact: true,
                    })
                ).first();
                if (await this.waitForGoToCartOrNetworkError(goToCart, networkError)) {
                    await goToCart.click();
                }
            } else if (await iconAddButton.isVisible()) {
                await iconAddButton.click();
            } else {
                await iconAddButtonByStructure.click();
            }

            await this.openCart(cartUrl);
            if (await this.waitForCartItem(expectedItemName, networkError)) {
                return;
            }
        }

        throw new Error(
            `Product "${expectedItemName}" was not added to the cart after ${maxAddToCartAttempts} attempts.`,
        );
    }

    private async waitForGoToCartOrNetworkError(
        goToCart: Locator,
        networkError: Locator,
    ): Promise<boolean> {
        const deadline = Date.now() + 5000;
        while (Date.now() < deadline) {
            if (await goToCart.isVisible()) {
                return true;
            }
            if (await networkError.isVisible()) {
                return false;
            }
            await this.page.waitForTimeout(250);
        }
        return false;
    }

    private async waitForCartItem(
        expectedItemName: string,
        networkError: Locator,
    ): Promise<boolean> {
        const item = (
            await this.web.findElement(expectedItemName, "getByText", undefined, {
                exact: true,
            })
        ).first();
        const deadline = Date.now() + 5000;
        while (Date.now() < deadline) {
            if (await item.isVisible()) {
                return true;
            }
            if (await networkError.isVisible()) {
                return false;
            }
            await this.page.waitForTimeout(250);
        }
        return await item.isVisible();
    }

    private async openCart(cartUrl: string): Promise<void> {
        if (!/\/viewcart(?:[/?]|$)/.test(this.page.url())) {
            const cartLink = (
                await this.web.findElement(/^Cart/, "getByRole", "link")
            ).first();
            if (await cartLink.isVisible()) {
                await cartLink.click();
            }
            if (!/\/viewcart(?:[/?]|$)/.test(this.page.url())) {
                await this.page.goto(cartUrl);
            }
        }

        await expect(this.page).toHaveURL(/\/viewcart(?:[/?]|$)/);
    }
}