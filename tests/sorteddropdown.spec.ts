import { test, expect, Locator } from "@playwright/test"


test("Multi Select drop down demo", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // const dropdownOption:Locator=page.locator("#animals>option"); //sorted order
    const dropdownOption:Locator=page.locator("#colors>option"); //not sorted order
    console.log(dropdownOption.allTextContents);

    const optionsText:string[]=(await dropdownOption.allTextContents()).map(text=>text.trim());
    console.log(optionsText);

    const originalText:string[] =[...optionsText];
    const sortedList:string[]=[...optionsText].sort();

    console.log("Original list: "+optionsText);
    console.log("Sorted list: "+sortedList);

    expect(originalText).toEqual(sortedList);

    //await page.waitForTimeout(5000);

});