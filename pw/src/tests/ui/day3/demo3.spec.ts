import { test, expect } from "@playwright/test";

test.only('basic 1st test', async ({ page }) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(2000);

    // const ct1 = await page.locator("#fruitTextListAdv li").textContent();
    // console.log(ct1);
    
    const ct2 = await page.locator("#fruitTextListAdv").textContent();
    console.log(ct2);

    const ct3 = await page.locator("#fruitTextListAdv").allTextContents();
    console.log(ct3);

    // const str1:string[] = await page.locator("#fruitTextListAdv li").allTextContents();
    // console.log(str1);
    
    // const str2:string[] = await page.locator("#fruitTextListAdv li").allInnerTexts();
    // console.log(str2);

    // const tc = await page.locator("#appleId").textContent();
    // console.log(tc);
    
    // console.log("---------------------------");

    // const it = await page.locator("#appleId").innerText();
    // console.log(it);

    await page.waitForTimeout(4000);

});