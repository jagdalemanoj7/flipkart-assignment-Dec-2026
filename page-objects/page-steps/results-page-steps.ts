import { expect, Page } from "@playwright/test";
import resultsPage from "../page-elements/results-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";

// This class contains all common methods and step definations related to cookies on login page
export class ResultsPageSteps {
    page: Page;
    web: WebCommons;
    itemName: string = '';
    itemPrice: string = '';
    comparedItemNames: string[] = [];

    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
        this.itemName = '';
        this.itemPrice = '';
        this.comparedItemNames = [];
    }

    // Method to verify results page is displayed
    async verifyResultsPageIsDisplayed() {
        await this.web.isElementVisible(
            resultsPage.searchProductValidationMessage,
            "xpath",
        );
        await this.web.waitForLoadPage();
        await this.web.waitForLoadDOMContent();
    }

    // click on Items checkbox and confirm each checkbox is actually checked
    async verifyItemChecked(noOfMobiles: number[], keys: string) {
        await this.verifyResultsPageIsDisplayed();
        this.comparedItemNames = [];

        for (let index = 0; index < noOfMobiles.length; index++) {
            const mobileIndex = noOfMobiles[index]!;
            const checkboxSpan = (await this.web.element(resultsPage.addToCompareCheckbox, "xpath")).nth(mobileIndex);
            const checkboxInput = (await this.web.element(resultsPage.addToCompareCheckboxInput, "xpath")).nth(mobileIndex);
            const productName = (await this.web.getElementText(resultsPage.productName, "xpath", mobileIndex))?.trim() ?? "";

            await checkboxSpan.scrollIntoViewIfNeeded();
            await expect(async () => {
                if (!(await checkboxInput.isChecked())) {
                    await checkboxSpan.click();
                }
                await expect(checkboxInput).toBeChecked({ timeout: 1000 });
            }).toPass({ timeout: 10000, intervals: [300, 500, 500, 1000] });

            this.comparedItemNames.push(productName);
        }
    }

    // click on specific element and return the newly opened product description page
    async verifyClickOnSpecificItem(noOfMobile: number): Promise<Page> {
        await this.web.waitForLoadPage();
        await this.web.waitForLoadDOMContent();
        this.itemName = (await this.web.getElementText(resultsPage.productName, "xpath", noOfMobile))?.trim() ?? "";
        this.itemPrice = await this.getProductPrice(noOfMobile);
        // console.log(`Product Name on Result Page : ${this.itemName}`);
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent("page"),
            this.web.clickOnNthElement(
                resultsPage.productName,
                "xpath",
                noOfMobile,
            ),
        ]);
        await newPage.waitForLoadState("domcontentloaded");
        return newPage;
    }

    private async getProductPrice(productIndex: number): Promise<string> {
        const productName = (await this.web.element(
            resultsPage.productName,
            "xpath",
        )).nth(productIndex);
        const productCard = await this.web.element(
            "xpath=ancestor::a[1]",
            "xpath",
            undefined,
            {},
            productName,
        );
        const priceElement = await this.web.element(
            resultsPage.productPrice,
            "xpath",
            undefined,
            {},
            productCard,
        );
        const priceCandidates = await priceElement.evaluateAll((elements) =>
            elements.map((element) => ({
                text: element.textContent?.trim() ?? "",
                isStruckThrough: getComputedStyle(element).textDecorationLine.includes(
                    "line-through",
                ),
            })),
        );
        const priceText =
            priceCandidates.find((candidate) => !candidate.isStruckThrough)?.text ??
            priceCandidates[0]?.text ??
            "";
        const price = priceText.match(/₹\s*[\d,]+/)?.[0];
        if (!price) {
            throw new Error(
                `Could not read the selected product's price from the search result: "${priceText}".`,
            );
        }
        return price.replace(/\s+/g, "");
    }

    



    /* // verify the cookies popup page logo's are displayed
    async verifyCookiesPopupLogosIsDisplayed() {
        await this.web.isElementVisible(
            cookiesPage.cookiesCreatioLogo,
            "xpath",
        );
        await this.web.isElementVisible(cookiesPage.cookiebotLogo, "xpath");
    }

    // verify the contents of cookies page
    async verifyCookiesPopupContent(expectedContent: string) {
        await this.web.isElementVisible(cookiesPage.cookiesContent, "xpath");
        const actualContent: string | null = await this.web.getElementText(
            cookiesPage.cookiesContent,
            "xpath",
        );
        await this.web.compareText(actualContent, expectedContent);
    }

    // verify all the selection buttons displayed in the cookies popup.
    async verifyCookiesPageSelectionButtons() {
        await this.web.isElementVisible(
            cookiesPage.cookiesAllowAllButton,
            "xpath",
        );
        await this.web.isElementVisible(
            cookiesPage.cookiesAllowSelectionBtton,
            "xpath",
        );
        await this.web.isElementVisible(cookiesPage.cookiesDenyButton, "xpath");
    }

    // verify show details link is displayed in the cookies popup.
    async verifyShowDetailsLink() {
        await this.web.isElementVisible(
            cookiesPage.cookiesShowDetails,
            "xpath",
        );
    }

    // click on the show details link in the cookies pop-up.
    async clickOnShowDetailsLink() {
        await this.web.click(cookiesPage.cookiesShowDetails, "xpath");
    }

    // verify the expanded view of Cookies Popup.
    async verifyExpandedViewOfCookiesPopup() {
        await this.web.isElementVisible(
            cookiesPage.cookiesDialogAbout,
            "xpath",
        );
    }

    // verify all the toggle/switch buttons displayed in the cookies popup.
    async verifyCookiesPageSwitchButtons() {
        await this.web.isElementVisible(
            cookiesPage.cookiesNecessaryToggle,
            "xpath",
        );
        await this.web.isElementVisible(
            cookiesPage.cookiesPreferencesToggle,
            "xpath",
        );
        await this.web.isElementVisible(
            cookiesPage.cookiesStatisticsToggle,
            "xpath",
        );
        await this.web.isElementVisible(
            cookiesPage.cookiesMarketingToogle,
            "xpath",
        );
    }

    // click on given selection button (allow all)
    async clickOnSelectionButton(buttonName: string) {
        switch (buttonName) {
            case "Allow All":
                await this.web.click(
                    cookiesPage.cookiesAllowAllButton,
                    "xpath",
                );
                break;

            case "Allow Selection":
                await this.web.click(
                    cookiesPage.cookiesAllowSelectionBtton,
                    "xpath",
                );
                break;

            case "Deny":
                await this.web.click(cookiesPage.cookiesDenyButton, "xpath");
                break;

            default:
                throw new Error(`Invalid button name: ${buttonName}`);
        }
    }

    // verfy cookies poopup closed
    async verifyCookiesPopupClosed() {
        await this.web.isElementHidden(cookiesPage.cookiesHeader, "xpath");
    } */
}
