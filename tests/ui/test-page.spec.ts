import { test, TestInfo } from "@playwright/test";
import { ResultsPageSteps } from "../../page-objects/page-steps/results-page-steps.ts";
import { HomePageSteps } from "../../page-objects/page-steps/home-page-steps.ts";
import { LoginPageSteps } from "../../page-objects/page-steps/login-page-steps.ts";
import { SigninPageSteps } from "../../page-objects/page-steps/signin-page-steps.ts";
import data from "../../testdata/ui/data.json" with { type: "json" };

let resultsPageSteps: ResultsPageSteps;
let loginPage: LoginPageSteps;
let homePage: HomePageSteps;
let signinPage: SigninPageSteps;
let testData: any;
let testInfo: TestInfo;

test.describe("Login Page Feature Test", () => {
    // Before each test, initialize the page objects and launch the application.
    test.beforeEach(async ({ page }) => {
        resultsPageSteps = new ResultsPageSteps(page);
        loginPage = new LoginPageSteps(page);
        signinPage = new SigninPageSteps(page);
        homePage = new HomePageSteps(page);
        await loginPage.launchApplication();
    });

    test("Verify add to cart functionality", async ({}, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await loginPage.clickOnCloseIcon();
        await homePage.verifyHomePageIsDisplayed();
        await homePage.searchProductAndValidate(
            testData["searchText"],
            testData["searchValidationMessage"],
            testData["searchValidationMessage"],
        );
        await resultsPageSteps.verifyItemCheckedAndAddedToCompareTray(
            testData["noOfMobiles"],
        );
    });

    /*  // Verify login functionality with valid credentials.
    test("Verify login functionality with valid credentials", async ({ }, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPageSelectionButtons();
        await cookiesPage.clickOnSelectionButton("Allow All");
        await cookiesPage.verifyCookiesPopupClosed();
        await loginPage.verifyLoginPageIsDisplayed();
        await loginPage.provideCredentials(
            testData["username"],
            testData["password"]
        );
        await loginPage.clickOnLoginButton();
        await signinPage.validateSignInPage()
        await signinPage.provideUsername(testData["username"]);
        await signinPage.clickOnContinue();
        await signinPage.providePassword(testData["password"]);
        await signinPage.clickOnContinue();
        await homePage.verifyHomePageIsDisplayed();
    });

    // Verify login functionality with invalid credentials.
    test("Verify login functionality with invalid credentials", async ({ }, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPageSelectionButtons();
        await cookiesPage.clickOnSelectionButton("Allow All");
        await cookiesPage.verifyCookiesPopupClosed();
        await loginPage.verifyLoginPageIsDisplayed();
        await loginPage.provideCredentials(
            testData["username"],
            testData["password"]
        );
        await loginPage.clickOnLoginButton();
        await signinPage.validateSignInPage();
    });
*/
    // Verify logout functionality with valid credentials.
});
