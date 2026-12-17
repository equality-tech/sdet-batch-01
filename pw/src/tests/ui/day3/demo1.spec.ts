import { test, expect } from "@playwright/test";

// test.use({
//     testIdAttribute: 'data-qa-id'
// });

test('basic 1st test', async ({page}) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(2000);

    //await page.getByRole("button", {name: "Login"}).first().click();
    //await page.getByRef

    //const pt = await page.title();
    //console.log(pt);

    // await page.goto('https://google.com');
    // await page.waitForTimeout(2000);
    // await page.goBack();
    // await page.waitForTimeout(2000);
    //await page.goForward();

    // const url = await page.url();
    // console.log(url);

    //await page.locator("//input[@id='usernameInput']").fill("i am by xpath");
    //await page.locator("xpath=//input[@id='usernameInput']").fill("i am by xpath");

    //await page.locator("input[id='usernameInput']").fill("i am by css");
    //await page.locator("css=input[id='usernameInput']").fill("i am by css");

    await page.waitForTimeout(4000);

});