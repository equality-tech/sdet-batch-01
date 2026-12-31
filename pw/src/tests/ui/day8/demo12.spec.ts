import { test, expect } from "@playwright/test";


const dummyData = {
    "page": 1,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": [
        {
            "id": 100,
            "email": "mdbasheer333@gmail.com",
            "first_name": "basheer",
            "last_name": "mohammad",
            "avatar": "https://reqres.in/img/faces/1-image.jpg"
        },
        {
            "id": 200,
            "email": "srini@gmail.com",
            "first_name": "srini",
            "last_name": "srini",
            "avatar": "https://reqres.in/img/faces/1-image.jpg"
        }
    ],
    "support": {
        "url": "https://reqres.in/go/playbook",
        "text": "Become a better CTO. A playbook of painful stories and practical advice from a two-time startup CTO."
    },
    "_meta": {
        "powered_by": "ReqRes",
        "docs_url": "https://reqres.in/docs",
        "upgrade_url": "https://app.reqres.in/upgrade",
        "example_url": "https://reqres.in/docs#example-app",
        "variant": "key_v1",
        "message": "You are on the shared demo (no personal key), which has a low daily limit. A free account gives you your own key with 250 requests a day, plus request logs and your own collections.",
        "cta": {
            "label": "Get a free key",
            "url": "https://app.reqres.in/?utm_source=reqres_api&utm_medium=json&utm_campaign=demo_meta_key"
        },
        "context": "keyless_success"
    }
}

const emptyData = {
    "page": 1,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": [],
    "support": {
        "url": "https://reqres.in/go/playbook",
        "text": "Become a better CTO. A playbook of painful stories and practical advice from a two-time startup CTO."
    },
    "_meta": {
        "powered_by": "ReqRes",
        "docs_url": "https://reqres.in/docs",
        "upgrade_url": "https://app.reqres.in/upgrade",
        "example_url": "https://reqres.in/docs#example-app",
        "variant": "key_v1",
        "message": "You are on the shared demo (no personal key), which has a low daily limit. A free account gives you your own key with 250 requests a day, plus request logs and your own collections.",
        "cta": {
            "label": "Get a free key",
            "url": "https://app.reqres.in/?utm_source=reqres_api&utm_medium=json&utm_campaign=demo_meta_key"
        },
        "context": "keyless_success"
    }
}

test('one', async ({ page }) => {

    await page.goto("https://mdbasheer333.github.io/equalitydemosite/#external-api-data");

    await page.route("*/**/api/users", async (route) => {
        
        //await route.fulfill({json: dummyData});
        //route.abort();

        // const resp = await route.fetch();
        // const realData = await resp.json();

        // realData.data.push({
        //     "id": 100,
        //     "email": "mdbasheer333@gmail.com",
        //     "first_name": "basheer",
        //     "last_name": "mohammad",
        //     "avatar": "https://reqres.in/img/faces/1-image.jpg"
        // });

        await route.fulfill({json: emptyData});

    });

    await page.locator("#fetchApiDataBtn").click();

    await page.waitForTimeout(30000);

});