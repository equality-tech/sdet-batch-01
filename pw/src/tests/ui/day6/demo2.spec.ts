import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#advanced-interactions");
    await page.waitForTimeout(2000);

    //await page.locator("#dragItem").dragTo(page.locator("#dropTarget"));
    //await page.locator("#dateField").pressSequentially("31-12-2026");
    //await page.getByRole("button", {name: "Shadow Button"}).click();

    //await page.locator("#rightClickBox").click({button:"right"});

    await page.waitForTimeout(4000);

});