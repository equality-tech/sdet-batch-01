import { test, expect } from "@playwright/test";


test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/");

    await page.waitForTimeout(2000);

    

    await page.waitForTimeout(4000);

});