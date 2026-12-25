import { test, expect } from "@playwright/test";

test.only('this then test', async ({page})=>{

    // page.goto("https://mdbasheer333.github.io/equalitydemosite/").then(()=>{
    //     console.log("navigation successfull");        
    // }).catch((err)=>{
    //     console.log("some issue in navigating");        
    // });

    // page.locator("").click().then(()=>{

    // });

    await page.goto('');
    await page.locator("").click();
    await page.locator("").innerText();

    page.url();

});