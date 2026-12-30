import { test, expect } from "@playwright/test";


test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/");

    await page.waitForTimeout(3000);

    //await page.reload();

    await page.getByRole("link", {name: "Dropdowns"}).click();
    //await page.waitForURL(/#dropdown-single/);

    //await page.waitForTimeout(1000);

    //NOTE Use web assertions that assert visibility or a locator-based locator.waitFor([options]) instead. Read more about locators.
    //await page.waitForSelector("select");

    //TASK TO BASHEER
    //await page.waitForResponse
    //await page.waitForRequest

    //await page.waitForEvent("download")

    //await page.waitForFunction()

    await page.close();

    //await page.waitForTimeout(4000);

});