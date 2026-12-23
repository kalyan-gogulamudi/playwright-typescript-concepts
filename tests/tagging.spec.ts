/**
 
test1 -Sanity
test2 - sanity, regression
test3 - Regression
 */
import {test,expect} from "@playwright/test";

/*
test("@sanity @regression Checking title of the Home page", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});
*/


test("Checking title of the Home page",{tag:'@sanity'}, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});



test("Check navigation to home",{tag:'@regression'}, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await page.getByRole("link", { name: "Store", exact: true }).click();
    await expect(page).toHaveURL(/store\.google\.com/);
});

test("Check top recommendations",{tag:['@sanity','@regression']}, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await page.getByRole("link", { name: "Store", exact: true }).click();
    await expect(page).toHaveURL(/store\.google\.com/);
});