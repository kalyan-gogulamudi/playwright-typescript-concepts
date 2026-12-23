import { test, expect } from "@playwright/test";

test("Autowaiting and Forcing", async ({ page }) => {
    // test.setTimeout(60000); //60sec
    test.slow()//90 sec (deafult is 30 sec)
    await page.goto("https://demowebshop.tricentis.com/");

    //Assertions -Auto wait works
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/", { timeout: 10000 });
    await expect(page.locator("text=Welcome to our store")).toBeVisible({ timeout: 10000 });

    //action -Auto wait works
    await page.locator("#small-searchterms").fill("Laptop", { force: true }); // search box - Force action(it will so not actionabilty)
    await page.locator(".button-1.search-box-button").click(); // clicking on search button - Force action
});