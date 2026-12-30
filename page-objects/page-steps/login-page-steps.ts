import { Page } from "@playwright/test";
import loginPage from "../page-elements/login-page-elements.json" with { type: "json" };
import { WebCommons } from "../../commons/ui/web-commons.ts";
import config from "../../config/config.json" with { type: "json" };

// This class will contain all the common methods or step definitions related to the login page of the application.
export class LoginPageSteps {
    page: Page;
    web: WebCommons;

    // Constructor to initialize the page and web commons
    constructor(page: Page) {
        this.page = page;
        this.web = new WebCommons(this.page);
    }

    // Method to launch the application
    async launchApplication(): Promise<void> {
        await this.web.launchApplication(config.app.url, config.app.title);
        // await this.web.
    }

    // Method to click on the close icon of the login page
    async clickOnCloseIcon(): Promise<void> {
        await this.web.click(loginPage.closeIcon, "xpath");
    }

    /* // verify login page is displayed
    async verifyLoginPageIsDisplayed(): Promise<void> {
        await this.web.isElementVisible(loginPage.loginFormTitle, "xpath");
    }

    // provide credentials
    async provideCredentials(username:string, password?:string): Promise<void> {
        await this.web.enterText(
            loginPage.emailText, "getByRole", 
            username, "textbox"
        );
        if(password){
            await this.web.enterText(
                loginPage.passwordText,"getByRole",
                password, "textbox",
            );
        }
    }

    // click on login
    async clickOnLoginButton(): Promise<void> {
        await this.web.click(loginPage.loginButton, "xpath");
    }

    // verify forgot password link is displayed
    async verifyForgotPasswordLinkIsDisplayed(): Promise<void> {
        await this.web.isElementVisible(
            loginPage.forgotPasswordLink,
            "getByText",
        );
    }

    // click on the forgot password link
    async clickOnForgotPasswordLink(): Promise<void> {
        await this.web.click(loginPage.forgotPasswordLink, "getByText");
    }

    // verify forgot password confirmation message
    async verifyForgotPasswordConfirmationMessage(): Promise<void> {
        await this.web.isElementVisible(
            loginPage.forgotPasswordConfirmationMessage,
            "getByText",
        );
    }

    // verify social media login icons
    async verifySocialMediaLoginIcons(): Promise<void> {
        await this.web.isElementVisible(loginPage.linkedInIcon, "xpath");
        await this.web.isElementVisible(loginPage.googleIcon, "xpath");
    }

    // verify login error message
    async verifyLoginErrorMessage(): Promise<void> {
        await this.web.isElementVisible(loginPage.loginErrorMessage, "getByText");
    }

    // verify the sign up link is displayed on the login page
    async verifySignUpLinkIsDisplayed(): Promise<void> {
        await this.web.isElementVisible(loginPage.signUpButton, "xpath");
    }

    // verify user is logged out successfully
    async verifyUserIsLoggedOut(): Promise<void> {
        await this.web.isElementVisible(loginPage.loginFormTitle, "xpath");
    } */
}
