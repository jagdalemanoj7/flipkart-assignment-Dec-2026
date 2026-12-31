import { expect, test } from "@playwright/test";

test("new pages inherit the browser window dimensions", async ({ page }) => {
    const originalSize = await page.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight,
    }));
    const newPage = await page.context().newPage();
    const newPageSize = await newPage.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight,
    }));
    expect(newPageSize).toEqual(originalSize);
    await newPage.close();
});
