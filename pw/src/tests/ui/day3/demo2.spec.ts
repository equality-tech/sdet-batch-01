import { test, expect } from "@playwright/test";

test('basic 1st test', async ({ page }) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(2000);

    //const totBtn = await page.locator(".colorBtn").count();
    //console.log(totBtn);

    // await page.locator(".colorBtn").first().click();
    // await page.waitForTimeout(2000);
    // await page.locator(".colorBtn").last().click();

    let eleCount = await page.locator(".sameBtn").count();

    console.log(eleCount);

    for (let i = 0; i < eleCount; i++) {
        await page.locator(".sameBtn").nth(i).click();
        await page.waitForTimeout(2000);
    }

    // await page.locator(".sameBtn").nth(0).click();
    // await page.locator(".sameBtn").nth(1).click();
    // await page.locator(".sameBtn").nth(2).click();

    await page.waitForTimeout(4000);

});