import { Page, Locator, expect } from "@playwright/test";

export class WebCommons {
    private readonly page: Page;

    // Constructor to initialize the page
    constructor(page: Page) {
        this.page = page;
    }

    // Common method to generate WebElement from the locator
    async findElement(
        locator: string | RegExp,
        locatorType: string,
        role?: Parameters<Page["getByRole"]>[0],
        options: { exact?: boolean } = {},
        scope: Page | Locator = this.page,
    ): Promise<Locator> {
        switch (locatorType) {
            case "xpath":
            case "css":
                if (typeof locator !== "string") {
                    throw new Error(`${locatorType} locators must be strings.`);
                }
                return scope.locator(locator);
            case "getByText":
                return scope.getByText(locator, { exact: options.exact });
            case "getByLabel":
                return scope.getByLabel(locator);
            case "getByPlaceholder":
                return scope.getByPlaceholder(locator);
            case "getByAltText":
                return scope.getByAltText(locator);
            case "getByTitle":
                return scope.getByTitle(locator);
            case "getByTestId":
                if (typeof locator !== "string") {
                    throw new Error("getByTestId locators must be strings.");
                }
                return scope.getByTestId(locator);
            case "getByRole":
                if (!role) {
                    throw new Error("getByRole requires an ARIA role.");
                }
                return scope.getByRole(role, {
                    name: locator,
                    exact: options.exact,
                });

            default:
                throw new Error(`Invalid locator Type: ${locatorType}`);
        }
    }

    async launchApplication(url: string, title: string): Promise<void> {
        await this.page.goto(url);
        await this.page.waitForURL(url);
        await expect(this.page).toHaveTitle(title);
    }

    // Scroll to specified element
    async scrollToElement(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await element.scrollIntoViewIfNeeded({ timeout: 50000 });
    }

    // Check if an element is visible
    async isElementVisible(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToElement(locator, locatorType, role);
        await expect(element).toBeVisible({ timeout: 10000 });
    }

    // Check if an element is visible and get boolean value
    async issElementVisible(
        locator: string,
        locatorType: string,
        role?: any,
        timeout: number = 5000,
    ): Promise<boolean> {
        const element = await this.findElement(locator, locatorType, role);
        try {
            await element.first().waitFor({ state: "visible", timeout });
            return true;
        } catch {
            return false;
        }
    }

    // Click an optional element if visible, retrying until it is hidden (handles late JS hydration)
    async clickUntilHidden(
        locator: string,
        locatorType: string,
        role?: any,
        timeout: number = 10000,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await expect(async () => {
            if (await element.isVisible()) {
                await element.click();
            }
            await expect(element).toBeHidden({ timeout: 500 });
        }).toPass({ timeout, intervals: [300, 500, 500, 1000] });
    }
    
    // Click to element
    async click(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToElement(locator, locatorType, role);
        await element.click();
    }

    // Click to element
    async clickWithFilter(
        locator: string,
        locatorType: string,
        filterText: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToElement(locator, locatorType, role);
        await element.filter({hasText: filterText}).click()
        // await element.click();
    }

    // Scroll to specified nth element
    async scrollToNthElement(
        locator: string,
        locatorType: string,
        index: number,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await element.nth(index).scrollIntoViewIfNeeded({ timeout: 50000 });
    }

    // Click on nth element
    async clickOnNthElement(
        locator: string,
        locatorType: string,
        index: number,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToNthElement(locator, locatorType, index, role);
        await element.nth(index).click({timeout: 20000});
    } 

    // Double Click
    async doubleClick(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.dblclick();
    }

    // Right click
    async rightClick(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.click({ button: "right" });
    }

    // Hover on an element
    async hoverElement(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToElement(locator, locatorType, role);
        await element.hover();
    }

    // Force Click to element
    async forceClick(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.click({ force: true });
    }

    // Clear to element
    async clearText(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.clear();
    }

    // Type text into the textbox element
    async enterText(
        locator: string,
        locatorType: string,
        text: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.fill(text);
    }

    // get the text provided in the textbox
    async getText(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<string> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        return await element.inputValue();
    }

    // get the text content from a filtered element
    async getFilteredText(
        locator: string,
        locatorType: string,
        filterText: string,
        role?: any,
    ): Promise<string> {
        const element = (await this.findElement(locator, locatorType, role)).filter({ hasText: filterText });
        return (await element.textContent())?.trim() ?? "";
    }

    // Press key on an element
    async pressKey(
        locator: string,
        locatorType: string,
        key: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.press(key);
    }

    // Keyboard press
    async keyboardKeyPress(
        keys:string
    ){
        await this.page.keyboard.press(keys)
    }

    // page go back
    async pageGoBack(){
        await this.page.goBack()
    }

    // Select option from dropdown
    async selectOption(
        locator: string,
        locatorType: string,
        option: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.selectOption(option);
    }

    // get the text from element using textContent() method
    async getElementText(
        locator: string,
        locatorType: string,
        index: number,
        role?: any,
    ): Promise<string | null> {
        const element = await this.findElement(locator, locatorType, role);
        // await this.scrollToElement(locator, locatorType, role);
        return await element.nth(index).textContent();
    }

    // get the text from element using innerText() method
    async getElementInnerText(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<string | null> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        return await element.innerText();
    }

    // get the text from filtered element using innerText() method
    async getFilteredElementInnerText(
        locator: string,
        locatorType: string,
        filterText: string,
        role?: any,
    ): Promise<string | null> {
        const element = await (await this.findElement(locator, locatorType, role)).filter({hasText: filterText});
        // await this.scrollToElement(locator, locatorType, role);
        return await (await element.innerText()).trim();
    }

    // Get element attribute
    async getElementAttribute(
        locator: string,
        locatorType: string,
        attribute: string,
        role?: any,
    ): Promise<string | null> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        return await element.getAttribute(attribute);
    }

    // Upload an element
    async uploadFile(
        locator: string,
        locatorType: string,
        filePath: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await this.scrollToElement(locator, locatorType, role);
        await element.setInputFiles(filePath);
    }

    // fetch element count
    async fetchElementCount(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<number>{
        return (await this.findElement(locator, locatorType, role)).count()
    }

    // Verify element having text value
    async verifyElementText(
        locator: string,
        locatorType: string,
        index: number,
        expectedText: string,
        role?: any,
    ) {
        // await (await this.findElement(locator, locatorType, role)).nth(index).waitFor({state: 'visible', timeout: 4000 })
        const element = await ((await this.findElement(locator, locatorType, role)).nth(index))
        await expect(element).toHaveText(expectedText);
    }    

    // Verify element contains expected text value
    async verifyElementContainsText(
        locator: string,
        locatorType: string,
        expectedText: string,
        role?: any,
    ) {
        const element = await this.findElement(locator, locatorType, role);
        await expect(element).toContainText(expectedText);
    }

    // Verify filtered element contains expected text value
    async verifyElementTextFilter(
        locator: string,
        locatorType: string,
        filterText: string,
        expectedText: string,
        role?: any,
    ) {
        const element = (await this.findElement(locator, locatorType, role)).filter({ hasText: filterText });
        await expect(element).toContainText(expectedText);
    } 

    // Check if an element is enabled
    async isElementEnabled(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await expect(element).toBeEnabled();
    }

    // Check if an element is hidden
    async isElementHidden(
        locator: string,
        locatorType: string,
        role?: any,
    ): Promise<void> {
        const element = await this.findElement(locator, locatorType, role);
        await expect(element).toBeHidden();
    }

    // Handle alert pop-up
    async handleAlert(
        action: "accept" | "dismiss",
        textToEnter?: string,
    ): Promise<void> {
        this.page.on("dialog", async (dialog) => {
            if (action === "accept") {
                await dialog.accept(textToEnter);
            } else {
                await dialog.dismiss();
            }
        });
    }

    // Take screenshot of the page
    async takeScreenshot(path: string): Promise<void> {
        await this.page.screenshot({ path });
    }

    // Compare text values
    async compareText(actual: string | null, expected: string) {
        if (!actual?.includes(expected)) {
            throw new Error(
                `Expected Value is ${expected} , But found ${actual}`,
            );
        }
    }

    // verify expected value contains actual value
    async verifyValueContains(actual: string, expected: string) { }

     // custum wait
    async waitForTimeout(timeout: number): Promise<void> {
        await this.page.waitForTimeout(timeout)
    }

    //  wait for page load
    async waitForLoadPage(): Promise<void> {
        await this.page.waitForLoadState("load")
    }

    //  wait for dom content load
    async waitForLoadDOMContent(): Promise<void> {
        await this.page.waitForLoadState("domcontentloaded")
    }
}
