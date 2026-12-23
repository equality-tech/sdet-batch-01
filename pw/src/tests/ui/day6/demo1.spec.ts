import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#alerts");
    await page.waitForTimeout(2000);

    page.on("dialog", async (dialog) => {
        const msg= dialog.message();
        console.log(msg);
        await dialog.accept();
    });

    await page.getByRole("button", {name: "Show Alert"}).click();
    await page.waitForTimeout(2000);
    await page.getByRole("button", {name: "Show Alert"}).click();
    await page.waitForTimeout(4000);

});

test('basic 2nd test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#alerts");
    await page.waitForTimeout(2000);

    // page.on("dialog", async (dialog) => {
    //     const msg= dialog.message();
    //     console.log(msg);
    //     await dialog.dismiss();
    // });
    // await page.getByRole("button", {name: "Show Confirm"}).click();    

    page.on("dialog", async (dialog) => {
        //dialog.defaultValue();
        //dialog.page
        const msg= dialog.message();
        console.log(msg);
        console.log(dialog.type());
        await dialog.accept("this is text by code");
    });

    await page.getByRole("button", {name: "Show Prompt"}).click();   

    await page.waitForTimeout(4000);

});