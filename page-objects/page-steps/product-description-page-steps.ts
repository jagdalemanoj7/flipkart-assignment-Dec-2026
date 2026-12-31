import { Page } from "@playwright/test";
import productDescriptionPage from "../page-elements/product-description-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";

// This class will contain all the common methods or step definitions related to the product description page of the application.
export class ProductDescriptionPageSteps {
    page: Page;
    web: WebCommons;
    productNameOnProdDesc: string;

    // Constructor to initialize the page and web commons
    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
        this.productNameOnProdDesc = "";
    }

    // Method to verify product description page is displayed or not
    async verifyProductDescriptionPageIsDisplayed(expectedItemName: string): Promise<void> {
        await this.web.waitForLoadPage();
        await this.web.waitForLoadDOMContent();
        await this.web.isElementVisible(productDescriptionPage.productTitle, "xpath");

        // Expand truncated product title if a "more" link is displayed inside h1
        await this.web.clickUntilHidden(productDescriptionPage.moreLink, "xpath");

        await this.web.verifyElementContainsText(
            productDescriptionPage.productTitle,
            "xpath",
            expectedItemName,
        );

        this.productNameOnProdDesc = await this.web.getFilteredText(
            productDescriptionPage.productTitle,
            "xpath",
            expectedItemName,
        );
        // console.log(`Product Name on Product Description Page : ${this.productNameOnProdDesc}`);
    }

    // Method to click on add to cart and verify button text changed to go to cart
    async clickOnAddToCart() {
        await this.web.click(productDescriptionPage.addToCartButton, 'xpath')
    }

    async verifyGoToCartLableAndClicked(cartLabel: string){
        await this.web.verifyElementText(productDescriptionPage.goToCartButton, 'xpath', 0, cartLabel)
        await this.web.click(productDescriptionPage.goToCartButton, 'xpath')
    }

}