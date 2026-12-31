import { test, TestInfo } from "@playwright/test";
import { ResultsPageSteps } from "../../page-objects/page-steps/results-page-steps.ts";
import { HomePageSteps } from "../../page-objects/page-steps/home-page-steps.ts";
import { LoginPageSteps } from "../../page-objects/page-steps/login-page-steps.ts";
import { CompareProductPageSteps } from "../../page-objects/page-steps/compare-product-page-steps.ts";
import { ProductDescriptionPageSteps } from "../../page-objects/page-steps/product-description-page-steps.ts";
import { ViewCartPageSteps } from "../../page-objects/page-steps/view-cart-page-steps.ts"
import data from "../../testdata/ui/data.json" with { type: "json" };

let resultsPage: ResultsPageSteps;
let loginPage: LoginPageSteps;
let homePage: HomePageSteps;
let compareProductPage: CompareProductPageSteps;
let productDescriptionPage: ProductDescriptionPageSteps
let viewCartPage: ViewCartPageSteps
let testData: any;
let testInfo: TestInfo;

test.describe("Login Page Feature Test", () => {
    // Before each test, initialize the page objects and launch the application.
    test.beforeEach(async ({ page }) => {
        resultsPage = new ResultsPageSteps(page);
        loginPage = new LoginPageSteps(page);
        compareProductPage = new CompareProductPageSteps(page);
        homePage = new HomePageSteps(page);
        productDescriptionPage = new ProductDescriptionPageSteps(page)
        viewCartPage = new ViewCartPageSteps(page)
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
        await resultsPage.verifyItemChecked(
            testData["noOfMobiles"],
            testData["goBackKey"],
        );

        await compareProductPage.verifyAddedToCompareTray(
            testData["noOfMobiles"],
            testData["goBackKey"],
            resultsPage.comparedItemNames,
        );

        const productPage = await resultsPage.verifyClickOnSpecificItem(testData["noOfMobile"]);
        productDescriptionPage = new ProductDescriptionPageSteps(productPage);

        await productDescriptionPage.verifyProductDescriptionPageIsDisplayed(resultsPage.itemName);

        await productDescriptionPage.addToCartAndOpenCart(
            testData["cartLabel"],
            resultsPage.itemName,
        );
        viewCartPage = new ViewCartPageSteps(productPage);
        await viewCartPage.verifyItemAndTotalAmountInCart(
            resultsPage.itemName,
            resultsPage.itemPrice,
        );
        await viewCartPage.increaseProductQuantity(resultsPage.itemName);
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
