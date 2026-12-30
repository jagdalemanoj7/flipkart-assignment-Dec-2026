import { Page } from "@playwright/test";
import cookiesPage from "../page-elements/cookies-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";

// This class contains all common methods and step definations related to cookies on login page
export class CookiesPageSteps {
    page: Page;
    web: WebCommons;

    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    //Method to verify cookie page is displayed
    async verifyCookiesPopupIsDisplayed() {
        await this.web.isElementVisible(cookiesPage.cookiesHeader, "xpath");
    }

    // verify the cookies popup page logo's are displayed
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
    }
}
