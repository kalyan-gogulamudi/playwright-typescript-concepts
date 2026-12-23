import { test, expect, Locator } from "@playwright/test"

test("Auto suggest drop down", async ({ page }) => {

    await page.goto("https://www.flipkart.com/");

    await page.locator("input[name='q']").first().fill("smart"); //search text
    await page.waitForTimeout(5000);

    //get all the suggested optins -->Ctrl+Shift+P on DOm-->emulate focused page
    const options: Locator = page.locator("ul>li");

    const count = await options.count();
    console.log(" Number of suggested options:" + count)//8

    //printing all the suggested options in the console
    //console.log("5th option:" + await options.nth(5).innerText())
    for (let i = 0; i < count; i++) {
        // console.log("Options:" + await options.nth(i).innerText())
        console.log("Options:" + await options.nth(i).textContent())
    }

    //select /click on the smart phone option
    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).innerText();
        if (text == 'smartphone') {
            options.nth(i).click;
            break;
        }

    }



});