import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#file-upload-download");
    await page.waitForTimeout(2000);

    // const downEvent = page.waitForEvent("download");

    // await page.getByRole("link", {name: "Download Sample File"}).click();

    // const download = await downEvent;

    // console.log(download.suggestedFilename());
    // await download.saveAs(download.suggestedFilename());

    //await page.locator("#uploadFile").setInputFiles("C:/Users/Rash/Desktop/basheer/sdet-b01/pw/dummy.txt");

    await page.waitForTimeout(4000);

});