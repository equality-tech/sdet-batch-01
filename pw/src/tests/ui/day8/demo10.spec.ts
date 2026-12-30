import { test, expect } from "@playwright/test";


test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/");

    await page.waitForTimeout(1000);

    // await page.locator("#testidBtn").evaluate((ele, arg)=>{
    //     console.log(arg);        
    // }, [100, 200]);

    // await page.locator("#testidBtn").evaluate((ele, arg)=>{
    //     console.log(arg);  
    //     (ele as HTMLButtonElement).click();
    // }, [100, 200]);

    //  const txt = await page.locator("#testidBtn").evaluate((ele, arg)=>{
    //     console.log(arg);  
    //     (ele as HTMLButtonElement).click();
    //     return (ele as HTMLButtonElement).innerText;
    // }, [100, 200]);

    // console.log(txt);

    // const values = await page.locator(".fruit").evaluateAll((eles, arg)=>{
    //     return eles.map((ele)=>(ele as HTMLElement).innerText);
    // }, 100);

    //const values = await page.locator(".fruit").evaluateAll((eles) => eles.map((ele) => (ele as HTMLElement).innerText));
    //console.log(values);

    // await page.evaluate(()=>{
    //     return document.title;
    // });

    //const wT = await page.evaluate(()=>document.title);
    //console.log(wT);

    // const values = await page.evaluate(()=>{
    //     return [...document.querySelectorAll('.fruit')].map((ele)=>(ele as HTMLElement).innerText)
    // });    

    //const values = await page.evaluate(() => [...document.querySelectorAll('.fruit')].map((ele) => (ele as HTMLElement).innerText));
    //console.log(values);

    //avoid using below method
    //NOTE Always prefer using Locators and web assertions over ElementHandles because latter are inherently racy.
    //await page.locator("").elementHandle
    //await page.locator("").elementHandles
    //await page.evaluateHandle()

    //const pag1 = page.locator("").page();
    

    await page.waitForTimeout(4000);

});