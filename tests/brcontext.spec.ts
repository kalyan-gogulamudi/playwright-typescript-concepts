import { test, expect, Locator, Page, chromium, firefox,webkit } from "@playwright/test";
//Browser --->Context --->pages
//Browser -->chromium,firefox,webkit

//Contexts---> we can have multiple users/apps for the same browser
//provide a way to operate multiple idependent browser sessions.

//page---> New Tab, window, popup 





test("Browser context demo", async () => {

    const browser = await chromium.launch();//create browser
    // const browser = await firefox.launch();
    const context = await browser.newContext();//cfreate context

    //creatinh 2 pages
    const page1 = await context.newPage();
    const page2 = await context.newPage();
    console.log("Nmber pages created: "+context.pages().length);//2

    await page1.goto("https://testautomationpractice.blogspot.com/");
    await expect(page1).toHaveTitle("Automation Testing Practice");
    await page2.goto("https://ui.vision/demo/webtest/frames/");
    await expect(page2).toHaveTitle("Frames - Web Automation Test");

    await page1.waitForTimeout(4000);
    await page2.waitForTimeout(4000);


});
