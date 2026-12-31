import { Page } from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons.ts";

export abstract class BasePageSteps {
    protected readonly web: WebCommons;

    constructor(protected readonly page: Page) {
        this.web = new WebCommons(page);
    }

    protected abstract getPageReadyLocator(): string;

    protected async verifyPageIsReady(): Promise<void> {
        await this.web.isElementVisible(this.getPageReadyLocator(), "xpath");
    }

    protected async waitForPageLoad(): Promise<void> {
        await this.web.waitForLoadPage();
        await this.web.waitForLoadDOMContent();
    }
}
