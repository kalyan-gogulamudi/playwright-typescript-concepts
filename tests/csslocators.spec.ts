/*

CSS cascading style sheets (CSS) are a cornerstone of web development, allowing developers to control the presentation and layout of web pages. In this project, we utilize CSS locators to identify and manipulate elements on a webpage for testing purposes.

html+js+css -> UI

2 types of css locators:
1) absolute css locators - starts from the root element and traverses down the DOM tree to the target element. They are less flexible and can break easily if the structure of the webpage changes.
2) relative css locators - starts from a specific element and traverses down the DOM tree to the target element. They are more flexible and can adapt to changes in the structure of the webpage.

tag with id                  -> tag#id     or #id
tag with class               -> tag.class   or .class
tag with any other attribute -> tag[attribute='value'] or [attribute='value']
tag with class and attribute -> tag.class[attribute='value'] or .class[attribute='value']

page.locator("css=tag#id") or page.locator("css=#id")
*/

import { test, expect, Locator } from "@playwright/test";

test("CSS locators demo", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/", {
        waitUntil: "domcontentloaded",
        timeout: 60_000,
    });

    //1. tag with id
    //tag#id
    const nameField: Locator = page.locator("input#name");
    await expect(nameField).toBeVisible();
    await nameField.fill("John");


    //2. tag with class
    //tag.class
    // const button: Locator = page.locator("button.btn");
    // await expect(button).toBeVisible();
    // await button.click();


    //3. tag with any other attribute
    //tag[attribute='value']
    const button: Locator = page.locator("button[onclick='myFunction()']");
    await expect(button).toBeVisible();
    await button.click();

    //4. tag with class and attribute
    //tag.class[attribute='value']
    const button2: Locator = page.locator("button.start[onclick='toggleButton(this)']");
    await expect(button2).toBeVisible();
    await button2.click();






    await page.waitForTimeout(2000);

})


