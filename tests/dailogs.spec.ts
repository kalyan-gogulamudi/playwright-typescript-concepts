import { test, expect, Locator } from "@playwright/test";

test("Simple dailog", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Register a alert handler
    page.on('dialog', dialog => {
        console.log("Dialog type is : " + dialog.type());//returns type of dialog
        expect(dialog.type()).toContain('alert');
        console.log("Dialog text : " + dialog.message());//returns message from dialog
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept()
    });


    await page.locator("#alertBtn").click(); //Open dailog

    await page.waitForTimeout(5000);

});

test("Confirmation dailog", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Register a alert handler
    page.on('dialog', dialog => {
        console.log("Dialog type is : " + dialog.type());//returns type of dialog
        expect(dialog.type()).toContain('confirm');
        console.log("Dialog text : " + dialog.message());//returns message from dialog
        expect(dialog.message()).toContain("Press a button!");
        // dialog.accept() //close dailog by accept
        dialog.dismiss()//close dialog by dismiss
    });


    await page.locator("#confirmBtn").click(); //Open confirmation dialog

    const text:string=await page.locator("#demo").innerText();
    console.log("output text: "+text)

    expect(await page.locator("#demo")).toHaveText("You pressed Cancel!");
    await page.waitForTimeout(5000);

});

test.only("Prompt dailog", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Register a alert handler
    page.on('dialog', dialog => {
        console.log("Dialog type is : " + dialog.type());//returns type of dialog
        expect(dialog.type()).toContain('prompt');
        console.log("Dialog text : " + dialog.message());//returns message from dialog
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");

        dialog.accept("John") //close dailog by accept

        // dialog.dismiss()//close dialog by dismiss
    });


    await page.locator("#promptBtn").click(); //Open prompt dialog

    const text:string=await page.locator("#demo").innerText();
    console.log("output text: "+text)

    expect(await page.locator("#demo")).toHaveText("Hello John! How are you today?");
    await page.waitForTimeout(5000);

});