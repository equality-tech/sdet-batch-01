import { test, expect } from "@playwright/test";



  test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#file-upload-download", {timeout: 35000});

    //await page.waitForTimeout(1000);

    //await page.locator("#showMessageBtn").click();
    //console.log("clicked on element");

    //await page.locator("#clickMessage").waitFor({state: "visible", timeout: 40000});
    //const tc = await page.locator("#clickMessage").textContent();
    //console.log(tc);
    
    //await expect(page.locator("#clickMessage")).toHaveText("This message appeared 35 seconds after click and will disappear after 20 seconds!");
    //await expect(page.locator("#clickMessage")).toHaveText("This message appeared 35 seconds after click and will disappear after 20 seconds");
    //await expect(page.locator("#clickMessage")).toHaveText("This message appeared 35 seconds after click and will disappear after 20 seconds!", {timeout: 45000});
    //await expect.soft(page.locator("#clickMessage")).toHaveText("This message appeared 35 seconds after click and will disappear after 20 seconds!", {timeout: 45000});

    //await page.waitForTimeout(3000);

  });
