import { test, expect } from "@playwright/test";

// test.use({
//     testIdAttribute: 'data-qa-id'
// });

test.only('basic 1st test', async ({page}) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(2000);

    //await page.getByAltText("Sample Image").click();
    //await page.getByPlaceholder("Enter username").first().fill("this is entered by getByPlaceholder")
    //await page.getByTitle("Help Link").click();

    //await page.getByLabel("Username", {exact: true}).fill("i am by getByLabel");
    
    //const text = await page.getByText("Playwright getBy Locators Demo").innerText();
    //console.log(text);    
    
    // await page.getByTestId("myTestBtn").click();
    // await page.getByTestId("customBtn").click();

    await page.getByRole("link", {name:""}).click();
    await page.waitForTimeout(4000);

});