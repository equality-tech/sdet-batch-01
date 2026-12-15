import { test, expect } from "@playwright/test";

test('basic 1st test', async ({page}) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(5000);

});