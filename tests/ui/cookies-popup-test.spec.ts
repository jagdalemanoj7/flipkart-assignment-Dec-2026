import { test, TestInfo } from "@playwright/test";
import { LoginPageSteps } from "../../page-objects/page-steps/login-page-steps.ts";
import { CookiesPageSteps } from "../../page-objects/page-steps/cookies-page-steps.ts";
import data from "../../testdata/ui/data.json" with { type: "json" };

let loginPage: LoginPageSteps;
let cookiePage: CookiesPageSteps;
let testData: any;
let testInfo: TestInfo;

test.describe("Cookies Popup Feature Tests", () => {
    
    // initialise the page objects delivery test case
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPageSteps(page);
        cookiePage = new CookiesPageSteps(page);
        await loginPage.launchApplication();
    });

    // Verify Cookies pop-up is displayed.
    test("Verify Cookies pop-up is displayed", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed();
    });

    // Verify Logos are displayed in Cookies pop-up.
    test("Verify Logos are displayed in Cookies pop-up", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyCookiesPopupLogosIsDisplayed()
    });

    // Verify Cookies pop-up contents is displayed.
    test("Verify Cookies pop-up contents is displayed", async ({}, testInfo : TestInfo) => { 
        testData = data[testInfo.title as keyof typeof data];       
        // testData = data["Verify Cookies pop-up contents is displayed"] 
        await cookiePage.verifyCookiesPopupIsDisplayed();
        await cookiePage.verifyCookiesPopupContent(testData["content"]);
    });

    // verify all the toggle/switch buttons displayed in the cookies popup
    test("Verify toggles are displayed in Cookies pop-up", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyCookiesPageSwitchButtons()
    });

    // Verify Show-details link is displayed in Cookies pop-up.
    test("Verify Show-details link is displayed in Cookies pop-up", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyShowDetailsLink()
    });

    // Verify Selection buttons are displayed in Cookies pop-up.
    test("Verify Selectoin buttons are displayed in Cookies pop-up", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyCookiesPageSelectionButtons()
    });

    // Verify cookies pop-up is disappeared after clicking on Allow All button.
    test("Verify cookies pop-up is disappeared after clicking on Allow All button", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyCookiesPageSelectionButtons()
        await cookiePage.clickOnSelectionButton('Allow All')        
        await cookiePage.verifyCookiesPopupClosed()
    });

    // Verify cookies expanded view details are displayed.
    test("Verify cookies expanded view details are displayed", async () => {
        await cookiePage.verifyCookiesPopupIsDisplayed()
        await cookiePage.verifyShowDetailsLink()
        await cookiePage.clickOnShowDetailsLink()
        await cookiePage.verifyExpandedViewOfCookiesPopup()
    })
});