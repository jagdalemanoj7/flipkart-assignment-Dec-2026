import { expect, Page } from "@playwright/test";
import resultsPage from "../page-elements/results-page-elements.json" with { type: "json" };
import compareProductPage from "../page-elements/compare-product-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";
import config from "../../config/config.json" with { type: "json" };

// This class will contain all the common methods or step definitions related to the login page of the application.
export class CompareProductPageSteps {
    page: Page;
    web: WebCommons;

    // Constructor to initialize the page and web commons
    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    async verifyAddedToCompareTray(noOfMobiles: number[], keys: string, expectedItemNames?: string[]) {
        const itemName: string[] = expectedItemNames && expectedItemNames.length > 0
            ? expectedItemNames
            : [];
        if (itemName.length === 0) {
            for (let index = 0; index < noOfMobiles.length; index++) {
                itemName[index] = (await this.web.getElementText(resultsPage.productName, "xpath", noOfMobiles[index]!))?.trim() ?? "";
            }
        }
        await this.web.isElementVisible(resultsPage.compareTray, "xpath");
        await this.web.click(resultsPage.compareTray, "xpath");
        await this.web.isElementVisible(compareProductPage.compareHeader, "xpath");

        const compareItems = await this.web.element(compareProductPage.productNameInCompareTray, "xpath");
        await expect(compareItems.first()).toBeVisible({ timeout: 10000 });
        const elementCount = await this.web.fetchElementCount(compareProductPage.productNameInCompareTray, "xpath");
        expect(elementCount).toBeGreaterThanOrEqual(itemName.length);

        for (let index = 0; index < elementCount; index++) {
            const expectedText = itemName[index % itemName.length]!;
            await this.web.verifyElementText(compareProductPage.productNameInCompareTray, "xpath", index, expectedText);
        }
        await this.web.pageGoBack();
    }

    /* // validate user is on signin page
    async validateSignInPage() {
        await this.web.isElementVisible(signinPage.loginPageImage, "xpath");
        await this.web.isElementVisible(signinPage.loginPageTitle, "xpath");
        await this.web.isElementVisible(signinPage.loginPageSubTitle, "xpath");
    }

    // provide email address
    async provideUsername(username: string) {
        await this.web.enterText(
            signinPage.textboxUsername,
            "getByPlaceholder",
            username,
        );
    }

    // click on email address continue button
    async clickOnContinue() {
        await this.web.click(signinPage.buttonContinue, "xpath");
    }

    // provide password
    async providePassword(password: string) {
        await this.web.enterText(signinPage.textboxPassword, "xpath", password);
    }

    // validate error message
    async validateSignInErrorMessage() {
        await this.web.isElementVisible(signinPage.errorMsg, "xpath");
    } */
}
