import { test, expect } from "@playwright/test";


test('basic 1st test', async ({page}) => {

    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(2000);

    await page.locator("#usernameInput").fill("this is value entered");
    await page.waitForTimeout(2000);

    const iv = await page.locator("#usernameInput").inputValue();
    console.log(iv);

    await page.locator("#usernameInput").clear();
    
    await page.waitForTimeout(4000);

});

test('basic 2nd test', async ({page}) => {

    //await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    //await page.waitForTimeout(2000);

    //try for button/links/images
    //await page.getByRole("button", {name:"Login"}).click();

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#checkbox-radio-demo");
    
    await page.waitForTimeout(2000);

    // await page.locator("#cbEnabled").check();
    // await page.locator("#cbEnabled").check();

    //await page.locator("#cbEnabledChecked").uncheck();

    //await page.locator("#radioEnabled").check();

    //await page.locator("#dblClickBtn").dblclick();
    
    //await page.locator("#hoverBox").hover();

    await page.waitForTimeout(4000);

});

test.only('basic 3rd test', async ({page}) => {


    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#dropdown-single");
    
    await page.waitForTimeout(2000);

    //await page.locator("#statesDropdown").selectOption("West Bengal");
    //await page.locator("#statesDropdown").selectOption({label: "Uttar Pradesh"});
    await page.locator("#statesDropdown").selectOption({index: 2});
    //await page.locator("#statesDropdown").selectOption("GJ");

    //const allTI = await page.locator("#statesDropdown option").allInnerTexts();
    //console.log(allTI);

    // const iv = await page.locator("#statesDropdown").inputValue();
    // console.log(iv);

    await page.locator("#fruitsDropdown").selectOption(['Banana', 'Grapes', 'Strawberry']);
    await page.waitForTimeout(2000);
    const iv = await page.locator("#fruitsDropdown").inputValue();
    console.log(iv);

    //await page.locator("#fruitsDropdown").selectOption([]); //all un select
    //await page.locator("#fruitsDropdown").selectOption(['Grapes']); //1st unselect all then select passed one

    await page.waitForTimeout(4000);

});