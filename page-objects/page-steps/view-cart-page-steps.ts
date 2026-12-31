import { expect, Page } from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons.ts";
import viewCartPage from "../page-elements/view-cart-page-elements.json" with { type: "json" };

// This class contains all common methods and step definations related to cookies on login page
export class ViewCartPageSteps {
    page: Page;
    web: WebCommons;

    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    async verifyItemAndTotalAmountInCart(
        expectedItemName: string,
        expectedPrice: string,
    ): Promise<void> {
        await expect(this.page).toHaveURL(/\/viewcart(?:[/?]|$)/);
        const item = await this.web.element(expectedItemName, "getByText", undefined, {
            exact: true,
        });
        await expect(item).toBeVisible();
        const cartItemPrice = (
            await this.web.element(expectedPrice, "getByText", undefined, {
                exact: true,
            })
        ).filter({ visible: true }).first();
        await expect(cartItemPrice).toBeVisible();

        const totalAmountLabel = await this.web.element(
            viewCartPage.totalAmountLabel,
            "getByText",
            undefined,
            { exact: true },
        );
        await expect(totalAmountLabel).toBeVisible();
        const totalAmountRow = await this.web.element(
            "xpath=..",
            "xpath",
            undefined,
            {},
            totalAmountLabel,
        );
        const actualPriceText = await totalAmountRow.innerText();
        let expectedAmount = Number(this.getAmountDigits(expectedPrice));
        const protectionFeeLabel = (
            await this.web.element("Protect Promise Fee", "getByText", undefined, {
                exact: true,
            })
        ).last();
        if (
            (await protectionFeeLabel.count()) > 0 &&
            (await protectionFeeLabel.isVisible())
        ) {
            const protectionFeeText = await protectionFeeLabel.evaluate((label) => {
                let current: Element | null = label;
                while (current?.parentElement) {
                    const amountSibling = Array.from(
                        current.parentElement.children,
                    ).find(
                        (sibling) =>
                            sibling !== current &&
                            /₹\s*[\d,]+/.test(sibling.textContent ?? ""),
                    );
                    if (amountSibling) {
                        return amountSibling.textContent ?? "";
                    }
                    current = current.parentElement;
                }
                return "";
            });
            expectedAmount += Number(
                this.getAmountDigits(protectionFeeText),
            );
        }
        const actualAmount = this.getAmountDigits(actualPriceText);
        expect(actualAmount).toBe(String(expectedAmount));
    }

    async increaseProductQuantity(expectedItemName: string): Promise<void> {
        const quantityDropdown = (
            await this.web.element("Qty: 1", "getByText", undefined, {
                exact: true,
            })
        ).filter({ visible: true }).first();
        await expect(quantityDropdown).toBeVisible();
        await quantityDropdown.click();

        const quantityTwoOption = (
            await this.web.element("2", "getByText", undefined, {
                exact: true,
            })
        ).filter({ visible: true }).first();
        await expect(quantityTwoOption).toBeVisible();
        await quantityTwoOption.click();

        const confirmationMessage = `You've changed ${expectedItemName} quantity to 2`;
        const confirmation = await this.web.element(
            confirmationMessage,
            "getByText",
            undefined,
            { exact: true },
        );
        await expect(confirmation).toBeVisible();
    }

    async removeItemFromCart(): Promise<void> {
        const removeOption = (
            await this.web.element("Remove", "getByText", undefined, {
                exact: true,
            })
        ).filter({ visible: true }).first();
        await expect(removeOption).toBeVisible();
        await removeOption.click();

        const removedMessage = await this.web.element(
            /item removed from (your )?cart/i,
            "getByText",
        );
        await expect(removedMessage).toBeVisible();
    }

    async verifyEmptyCartScreen(): Promise<void> {
        const missingItemsMessage = await this.web.element(
            "Missing Cart items?",
            "getByText",
            undefined,
            { exact: true },
        );
        const continueShoppingMessage = await this.web.element(
            "Continue Shopping",
            "getByText",
            undefined,
            { exact: true },
        );
        await expect(missingItemsMessage).toBeVisible();
        await expect(continueShoppingMessage).toBeVisible();
    }

    private getAmountDigits(priceText: string): string {
        const amount = priceText.match(/₹\s*([\d,]+)/)?.[1];
        if (!amount) {
            throw new Error(`Could not extract an amount from "${priceText}".`);
        }
        return amount.replace(/,/g, "");
    }
}