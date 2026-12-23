import { test, expect, Page, chromium } from "@playwright/test";

test("Handle tabs", async () => {

    const browser = await chromium.launch();//create browser
    // const browser = await firefox.launch();
    const context = await browser.newContext();//cfreate context

    //creatinh 2 pages
    const parentPage = await context.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    // 2 stateme nt should go parallely
    //context.waitForEvent('page'); //pending, fulfilled,rejected
    //parentPage.locator("button:has-text('New Tab)").click();//open new tab/page

    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()]);
    await childPage.waitForLoadState("domcontentloaded");

    //Approch1: switch between pages and get titles
    const pages = context.pages(); //returns a array
    console.log("Number of pages created: " + pages.length);

    console.log("Title of the Parent page: " + await pages[0].title());
    console.log("Title of the child page: " + await pages[1].title());


    //Approch2: alternate
    console.log("Title of the Parent page: "+await parentPage.title());
    console.log("Title of the Child page: "+await childPage.title());

    await browser.close();

});