import { Page } from "@playwright/test";
import signinPage from "../page-elements/signin-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";
import config from "../../config/config.json" with { type: "json" };

// This class will contain all the common methods or step definitions related to the login page of the application.
export class SigninPageSteps {
    page: Page;
    web: WebCommons;

    // Constructor to initialize the page and web commons
    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    // validate user is on signin page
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
    }
}
