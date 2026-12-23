import {test, expect,Locator} from "@playwright/test";

// /*
test("Handle Dynamic Elements using CSS selectors", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //using css
    for(let i=1;i<=5;i++){
        const button:Locator=page.locator('button[name="start"],button[name="stop"]');
        await expect(button).toBeVisible();

        await button.click();
        await page.waitForTimeout(1000);
    }
});
// */


//using playwright specific locators
test("Handle Dynamic Elements using playwright specific locators", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    for (let i = 1; i <= 5; i++) {
        const button: Locator = page.getByRole("button", { name: /start|stop/i });
        await expect(button).toBeVisible();

        await button.click();
        await page.waitForTimeout(1000);
    }
});
