import { test, expect, Locator } from "@playwright/test"


test("Multi Select drop down demo", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dropdownOption:Locator=page.locator("#animals>option"); //not having duplicates
    // const dropdownOption: Locator = page.locator("#colors>option"); //having duplicates

    const optionText: string[] = (await dropdownOption.allTextContents()).map(text => text.trim());

    const myset=new Set<string>();
    const duplicates:string[]=[];

    for(const text of optionText){
        if(myset.has(text)){
            duplicates.push(text);

        }else{
        myset.add(text);
        }
    }

    console.log("Duplicates options are:===>"+duplicates);
    if(duplicates.length>0){
    console.log("Duplicates options found."+duplicates);
    }else console.log("No duplicates options are found..")
    expect(duplicates.length).toBe(0);



});