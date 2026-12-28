import { test, expect } from "@playwright/test";


//test.describe.configure({ retries: 2 });



  test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/")
   
    await page.waitForTimeout(1000);
    await page.click("#testidBtn");
    await page.fill("#testidBtn", "this is basheer");;

    await page.locator("").locator("");

    await page.waitForTimeout(3000);

  });
