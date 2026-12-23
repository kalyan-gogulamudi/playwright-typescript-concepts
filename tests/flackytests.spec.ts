import {test,expect} from "@playwright/test";

test.only("screenshots from config", async ({ page,context }) => {

context.tracing.start({screenshots:true,snapshots:true});

    await page.goto("https://www.demoblaze.com/index.html");
    await page.getByRole("link", { name: "Log in" }).click();
    await page.locator("#loginusername").fill("demo");
    await page.locator("#loginpassword").fill("demo");
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
    await page.getByRole("link", { name: "Log out" }).click();
    await page.waitForTimeout(8000);
    await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();

    context.tracing.stop({path:'trace.zp'})
});