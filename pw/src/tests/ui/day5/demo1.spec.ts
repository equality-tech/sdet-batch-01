import { test, expect } from "@playwright/test";


test('basic 1st test', async ({page}) => {


    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#and-or-locators");
    
    await page.waitForTimeout(2000);

    //await page.getByRole("button", {name: "Place order"}).and(page.getByTestId("ck-submit")).click();
    //await page.locator("xpath=//button[text()='Place order' and @data-testid='ck-submit']").click();
    
    //await page.getByRole("button", {name: "Sign In To App"}).or(page.getByRole("button", {name: "Login To App"})).click();

    //const ait = await page.locator("#fruitList li").filter({hasText:"Grapes"}).allInnerTexts();
    //const ait = await page.locator("#fruitList li").filter({hasNotText:"Grapes"}).allInnerTexts();
    //const ait = await page.locator("#fruitList li").filter({hasText:/P/g}).allInnerTexts();
    //const ait = await page.locator("#fruitList li").filter({has: page.getByText("Orange")}).allInnerTexts();
    //const ait = await page.locator("#fruitList li").filter({hasNot: page.getByText("Orange")}).allInnerTexts();
    //const ait = await page.locator("#fruitList li").filter({visible: true}).allInnerTexts();
    //console.log(ait);

    // await page.locator("#productFilterExample .filter-row")
    // .filter({hasText: "Wireless Mouse"})
    // .getByRole("button", {name: "Add to cart"}).click();

    await page.waitForTimeout(4000);

});