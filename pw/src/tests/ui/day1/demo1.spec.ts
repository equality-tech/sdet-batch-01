import { test, expect } from "@playwright/test";

//page is fixture
test('basic 1st test', async ({page}) => {
    //const {page} : obj;
    await page.goto('https://mdbasheer333.github.io/equalitydemosite/');
    await page.waitForTimeout(10000);
});

test('this is login', async ({page})=>{
    
});

// function test1(a:any, callack:any){
//     console.log();
//     callack();
//     console.log();
// }