import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#modal-demo");
    await page.waitForTimeout(2000);

    await page.getByRole("button", { name: "Open Modal" }).click();
    await page.waitForTimeout(2000);
    //await page.getByRole("button", {name: "Close Modal"}).click();

    const res = await page.getByRole("button", { name: "Close Modal" }).isVisible();
    if (res) {
        await page.getByRole("button", { name: "Close Modal" }).click();
    }

    await page.waitForTimeout(4000);

});