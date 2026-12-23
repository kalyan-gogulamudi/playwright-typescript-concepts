import { test, expect, Page } from "@playwright/test";

test("Handle Popups", async ({browser}) => {
    
    const context = await browser.newContext();//cfreate context
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    //multiple popups
    // await page.waitForEvent("popup");
    // await page.locator("#PopUp").click();

    const popups: Page[] = [];
    context.on("page", popup => popups.push(popup));
    await page.locator("#PopUp").click();
    await expect.poll(() => popups.length).toBe(2);
    const [popup1, popup2] = popups;

    const allPopupWindows=context.pages(); //returns array of pages
    console.log("Number of Pages/Windows: "+allPopupWindows.length);

    await Promise.all([popup1.waitForLoadState(), popup2.waitForLoadState()]);
    console.log(popup1.url());
    console.log(popup2.url());

    for(const pw of allPopupWindows){
        const title =pw.title();
        console.log("Titles.."+await title);

        if((await title).includes("Playwright")){
        await pw.locator(".getStarted_Sjon").click();
        await pw.close();

        }
    }
    await page.waitForTimeout(5000);

})