import {test, expect} from '@playwright/test'

test('login test1', async ({page})=>{

    console.log("i am test1");
    

});

test.only('login test2', async ({page})=>{

    page.waitForTimeout(4000).then(()=>{

    });

    await page.waitForTimeout(4000);
    console.log("i am test2");

});

// test.only('login test3', async ({page})=>{

//     await page.waitForTimeout(4000);
//     console.log("i am test3");

// });