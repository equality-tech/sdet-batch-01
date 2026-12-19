import { test, expect } from "@playwright/test";


test('basic 1st test', async ({ page }) => {


    //await page.goto("https://mdbasheer333.github.io/equalitydemosite/#data-testid-demo");    
    //await page.waitForTimeout(2000);

    //await page.getByPlaceholder("Enter username").first().focus();
    //await page.waitForTimeout(2000);
    //await page.getByPlaceholder("Enter username").first().blur();

    // await page.goto("https://mdbasheer333.github.io/equalitydemosite/#same-name-buttons");
    // await page.waitForTimeout(2000);

    // const allBtns = await page.locator(".sameBtn").all();
    // console.log(allBtns.length);

    // for(const eachBtn of allBtns){
    //     await eachBtn.click();
    //     await page.waitForTimeout(1000);
    // }

    // await page.waitForTimeout(4000);

});

test.only('basic 2nd test', async ({ page }) => {


    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#data-testid-demo");
    await page.waitForTimeout(2000);

    //const bbx = await page.getByTestId("myTestBtn").boundingBox();
    //console.log(bbx);

    //await page.getByTestId("myTestBtn").click();

    // const clickMeBtn = page.getByTestId("myTestBtn").describe("click me1 button");
    // await clickMeBtn.click();
    // console.log(clickMeBtn.description());

    // const ph = await page.locator("#usernameInput").getAttribute("placeholder");
    // console.log(ph);

    // const id = await page.locator("#usernameInput").getAttribute("id");
    // console.log(id);

    // const randomA = await page.locator("#usernameInput").getAttribute("asdsad");
    // console.log(randomA);

    // await page.locator("#usernameInput").highlight({
    //     style: 'outline: 2px dashed red; background-color: rgba(255, 0, 0, 0.2);'
    // });

    // await page.waitForTimeout(3000);
    // await page.locator("#usernameInput").hideHighlight();

    //isChecked
    //isDisabled
    //isEditable
    //isEnabled
    //isHidden
    //isVisible

    await page.waitForTimeout(4000);

});