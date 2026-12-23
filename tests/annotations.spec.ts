/*
annotations:
===========
only
skip
fail
fixme
slow

 */


import { test, expect } from "@playwright/test";


//only
test("test1", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});


//skip
test.skip("test2", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});


//skip the test based on some condition
test.skip("test3", async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', "This test skipped if the browser is firefix");
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});

//fail
test.fail("test4", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});


//fixme
test.fixme("test5", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});


//slow
test("test6", async ({ page }) => {
    test.slow();// triple the default time out (default :30 sec: after tripping:90 sec)

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});