import { expect } from "@playwright/test";
import resultsPage from "../page-elements/results-page-elements.json" with { type: "json" };
import compareProductPage from "../page-elements/compare-product-page-elements.json" with { type: "json" };
import { BasePageSteps } from "./base-page-steps.ts";
import config from "../../config/config.json" with { type: "json" };

// This class will contain all the common methods or step definitions related to the login page of the application.
export class CompareProductPageSteps extends BasePageSteps {
    protected override getPageReadyLocator(): string {
        return compareProductPage.compareHeader;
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
        await this.verifyPageIsReady();

        const compareItems = await this.web.findElement(compareProductPage.productNameInCompareTray, "xpath");
        await expect(compareItems.first()).toBeVisible({ timeout: 10000 });
        const elementCount = await this.web.fetchElementCount(compareProductPage.productNameInCompareTray, "xpath");
        expect(elementCount).toBeGreaterThanOrEqual(itemName.length);

        for (let index = 0; index < elementCount; index++) {
            const expectedText = itemName[index % itemName.length]!;
            await this.web.verifyElementText(compareProductPage.productNameInCompareTray, "xpath", index, expectedText);
        }
        await this.web.pageGoBack();
    }

}
