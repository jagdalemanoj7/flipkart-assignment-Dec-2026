import { test, TestInfo } from "@playwright/test";
import { CookiesPageSteps } from "../../page-objects/page-steps/results-page-steps.ts";
import { HomePageSteps } from "../../page-objects/page-steps/home-page-steps.ts";
import { LoginPageSteps } from "../../page-objects/page-steps/login-page-steps.ts";
import { SigninPageSteps } from "../../page-objects/page-steps/signin-page-steps.ts";
import data from "../../testdata/ui/data.json" with { type: "json" };

let cookiesPage: CookiesPageSteps;
let loginPage: LoginPageSteps;
let homePage: HomePageSteps;
let signinPage: SigninPageSteps;
let testData: any;
let testInfo: TestInfo;

test.describe("Login Page Feature Test", () => {
    // Before each test, initialize the page objects and launch the application.
    test.beforeEach(async ({ page }) => {
        cookiesPage = new CookiesPageSteps(page);
        loginPage = new LoginPageSteps(page);
        signinPage = new SigninPageSteps(page);
        homePage = new HomePageSteps(page);
        await loginPage.launchApplication();
    });

    // Verify login functionality with valid credentials.
    test("Verify login functionality with valid credentials", async ({}, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPageSelectionButtons();
        await cookiesPage.clickOnSelectionButton("Allow All");
        await cookiesPage.verifyCookiesPopupClosed();
        await loginPage.verifyLoginPageIsDisplayed();
        await loginPage.provideCredentials(
            testData["username"],
            testData["password"],
        );
        await loginPage.clickOnLoginButton();
        await signinPage.validateSignInPage();
        await signinPage.provideUsername(testData["username"]);
        await signinPage.clickOnContinue();
        await signinPage.providePassword(testData["password"]);
        await signinPage.clickOnContinue();
        await homePage.verifyHomePageIsDisplayed();
        // await homePage.verifyHomeMenu()
        // await homePage.verifyUserMenu()
        // await homePage.verifySettingMenu()
        // await homePage.verifyAuditLogMenu()
    });

    //    Verify login functionality with invalid credentials
    test("Verify login functionality with invalid credentials", async ({}, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPageSelectionButtons();
        await cookiesPage.clickOnSelectionButton("Allow All");
        await cookiesPage.verifyCookiesPopupClosed();
        await loginPage.verifyLoginPageIsDisplayed();
        await loginPage.provideCredentials(
            testData["username"],
            testData["password"],
        );
        await loginPage.clickOnLoginButton();
        await signinPage.validateSignInPage();
        await signinPage.provideUsername(testData["username"]);
        await signinPage.clickOnContinue();
        await signinPage.providePassword(testData["password"]);
        await signinPage.clickOnContinue();
        await signinPage.validateSignInErrorMessage();
    });

    // Verify logout functionality with valid credentials.
    test("Verify logout functionality with valid credentials", async ({}, testInfo: TestInfo) => {
        testData = data[testInfo.title as keyof typeof data];
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPageSelectionButtons();
        await cookiesPage.clickOnSelectionButton("Allow All");
        await cookiesPage.verifyCookiesPopupClosed();
        await loginPage.verifyLoginPageIsDisplayed();
        await loginPage.provideCredentials(
            testData["username"],
            testData["password"],
        );
        await loginPage.clickOnLoginButton();
        await signinPage.validateSignInPage();
        await signinPage.provideUsername(testData["username"]);
        await signinPage.clickOnContinue();
        await signinPage.providePassword(testData["password"]);
        await signinPage.clickOnContinue();
        await homePage.verifyHomePageIsDisplayed();
        // await homePage.verifyHomeMenu()
        // await homePage.verifyUserMenu()
        // await homePage.verifySettingMenu()
        // await homePage.verifyAuditLogMenu()
        await homePage.verifyBtIconMenu();
        await homePage.clickOnBtIconMenu();
        await homePage.verifyYourProfileSubMenu();
        await homePage.verifyLogoutSubMenu();
        await homePage.clickOnLogout();
        await signinPage.validateSignInPage();
        // await loginPage.verifyLoginPageIsDisplayed();
    });
});
