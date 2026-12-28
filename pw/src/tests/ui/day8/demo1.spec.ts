import { test, expect } from "@playwright/test";

test.only('test1', async ({ page }) => {

    await test.step('Log in', async () => {
        await page.goto("https://mdbasheer333.github.io/equalitydemosite");
        console.log("login to app");
    });

    await test.step('verify home page', async () => {
        await expect(page.title()).toBe('');
        console.log("verify home page");
    });

    await test.step('do checkout', async () => {
        console.log("do checkout");
    });

    await test.step('logout', async () => {
        console.log("logout");
    });

});