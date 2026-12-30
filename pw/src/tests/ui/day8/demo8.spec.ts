import { test, expect } from "@playwright/test";



  test('one', async ({ page }) => {

    //await page.goto("https://mdbasheer333.github.io/equalitydemosite/#data-testid-demo");

    // await page.waitForTimeout(2000);
    // await page.locator("#usernameInput").fill("basheer mohammad");

    // await page.waitForTimeout(2000);
    // await page.locator("#usernameInput").selectText();
    // await page.waitForTimeout(4000); 

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#file-upload-download");

    // await page.waitForTimeout(2000);
    // await page.locator("#showMessageBtn").dispatchEvent('click');
    // console.log("clicked...!");
    
    //  await page.locator("#messageContainer").waitForFunction((ele) => ele.textContent !== "");
    //  const tx = await page.locator("#messageContainer").textContent();
    //  console.log(tx); 

    await page.waitForTimeout(4000); 

  });
