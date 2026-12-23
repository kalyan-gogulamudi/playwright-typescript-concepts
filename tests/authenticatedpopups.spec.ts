import { test, expect, Page } from "@playwright/test";

test("Handle Popups", async ({browser}) => {
    
    const context = await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});//create context
    const page = await context.newPage();

    /*//https://username:password@the-internet.herokuapp.com/basic_auth
    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState();//wait for loaded completely
    
    await expect(page.locator('text=Congratulations')).toBeVisible();


    await page.waitForTimeout(5000);
    */

    //Approch2: Referable
    await page.goto("https://the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState();//wait for loaded completely
    
    await expect(page.locator('text=Congratulations')).toBeVisible();


    await page.waitForTimeout(5000);



});