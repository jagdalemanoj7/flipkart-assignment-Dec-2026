import { Page } from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons.ts";
import homePage from "../page-elements/home-page-elements.json" with { type: "json" };

export class HomePageSteps {
    page: Page;
    web: WebCommons;

    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    // Method to verify home page is displayed or not
    async verifyHomePageIsDisplayed(): Promise<void> {
        await this.web.isElementVisible(homePage.flipkartLogo, "xpath");
        // await this.web.isElementVisible(homePage.travelLink, "xpath");
        // await this.web.isElementVisible(
        //     homePage.deliveryAddressRightArrow,
        //     "xpath",
        // );
        // await this.web.isElementVisible(homePage.searchTextBar, "xpath");
        // await this.web.isElementVisible(homePage.profileIcon, "xpath");
        // await this.web.isElementVisible(homePage.moreLink, "xpath");
        // await this.web.isElementVisible(homePage.cartLink, "xpath");
    }

    // click & search the product
    async searchProductAndValidate(searchText: string, searchEnter: string, validationMessage: string): Promise<void> {
        await this.web.click(homePage.searchTextBox, 'xpath')
        await this.web.enterText(homePage.searchTextBox, 'xpath', searchText)
        await this.web.click(homePage.searchIcon, 'xpath')
    }


    /*     // verify Home menu
    async verifyHomeMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.homeMenu, 'xpath')
        await this.web.isElementEnabled(homePage.homeMenu, 'xpath')
    }

    // click on Home menu 
    async clickOnHomeMenu(): Promise<void> {
        await this.web.click(homePage.homeMenu, 'xpath')
    }

    // verify Users menu
    async verifyUserMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.userMenu, 'getByTestId')
        await this.web.isElementEnabled(homePage.userMenu, 'getByTestId')
    }

    // click on Users menu 
    async clickOnUserMenu(): Promise<void> {
        await this.web.click(homePage.userMenu, 'getByTestId')
    }

    // verify Setting menu
    async verifySettingMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.settingsMenu, 'getByTestId')
        await this.web.isElementEnabled(homePage.settingsMenu, 'getByTestId')
    }

    // click on Setting menu 
    async clickOnSettingMenu(): Promise<void> {
        await this.web.click(homePage.settingsMenu, 'getByTestId')
    }

    // verify Audit Log menu
    async verifyAuditLogMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.auditLogMenu, 'getByTestId')
        await this.web.isElementEnabled(homePage.auditLogMenu, 'getByTestId')
    }

    // click on Audit Log menu 
    async clickOnAuditLogMenu(): Promise<void> {
        await this.web.click(homePage.auditLogMenu, 'getByTestId')
    }

    // verifyBtIconMenu
    async verifyBtIconMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.btMenu, 'xpath')
        await this.web.isElementEnabled(homePage.btMenu, 'xpath')
    }

    // click on BT Icon menu 
    async clickOnBtIconMenu(): Promise<void> {
        await this.web.click(homePage.btMenu, 'xpath')
    }

    // verify logout submenu
    async verifyLogoutSubMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.logOutSubMenu, 'getByText')
        await this.web.isElementEnabled(homePage.logOutSubMenu, 'getByText')
    }

    // click on logout submenu
    async clickOnLogout(): Promise<void> {
        await this.web.click(homePage.logOutSubMenu, 'getByText')
    }

    // verify profile submenu
    async verifyYourProfileSubMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.yourProfileSubMenu, 'getByText')
        await this.web.isElementEnabled(homePage.yourProfileSubMenu, 'getByText')
    }

    // click on your profile submenu
    async clickOnYourProfile(): Promise<void> {
        await this.web.click(homePage.yourProfileSubMenu, 'getByText')
    }

    // verify site menu
    async verifySiteMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.siteMenu, 'getByText')
        await this.web.isElementEnabled(homePage.siteMenu, 'getByText')
    }

    // click on site
    async clickOnSite(): Promise<void> {
        await this.web.click(homePage.siteMenu, 'getByText')
    }

    // verify application hub menu
    async verifyApplicationHubMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.applHubLink, 'getByText')
        await this.web.isElementEnabled(homePage.applHubLink, 'getByText')
    }

    // click on Application Hub
    async clickOnApplicationHub(): Promise<void> {
        await this.web.click(homePage.applHubLink, 'getByText')
    }

    // verify users menu
    async verifyUsersMenu(): Promise<void> {
        await this.web.isElementVisible(homePage.usersLink, 'getByTest')
        await this.web.isElementEnabled(homePage.usersLink, 'getByText')
    }

    // click on Users
    async clickOnUsers(): Promise<void> {
        await this.web.click(homePage.usersLink, 'getByText')
    }

    // verify get a free trial button
    async verifyGetFreeTrial(): Promise<void> {
        await this.web.isElementVisible(homePage.getAfreeTrial, 'xpath')
        await this.web.isElementEnabled(homePage.getAfreeTrial, 'xpath')
    }

    // click on Get A Free Trial
    async clickOnGetFreeTrial(): Promise<void> {
        await this.web.click(homePage.getAfreeTrial, 'xpath')
    } */
}
