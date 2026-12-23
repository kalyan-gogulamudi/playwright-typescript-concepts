import { test, expect } from "@playwright/test";

test("Sreenshot demo", async ({ page }, testInfo) => {

    await page.goto("https://demowebshop.tricentis.com/");
    const timestamp = new Date()
        .toISOString()
        .replace(/\.\d{3}Z$/, "")
        .replace(/:/g, "");

    //page sreenshot
    // await page.screenshot({
    //     path: testInfo.outputPath(`homepage-${timestamp}.png`)
    // });

    // fullpage screen shot
    // await page.screenshot({
    //     path: testInfo.outputPath(`fullpage-${timestamp}.png`),
    //     fullPage: true
    // });

    //specific log
    // const log = await page.locator("img[alt='Tricentis Demo Web Shop']");
    // await log.screenshot({ path: testInfo.outputPath(`logo-${timestamp}.png`) });

    // await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({
    //     path: testInfo.outputPath(`logo-${timestamp}.png`)
    // });


    await page.locator('.product-grid.home-page-product-grid').screenshot({
        path: testInfo.outputPath(`feature_Products-${timestamp}.png`)
    });


});

test.only("screenshots from config", async ({ page }) => {
    await page.goto("https://www.demoblaze.com/index.html");
    await page.getByRole("link", { name: "Log in" }).click();
    await page.locator("#loginusername").fill("demo");
    await page.locator("#loginpassword").fill("demo1");
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
    await page.getByRole("link", { name: "Log out" }).click();
    await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
});