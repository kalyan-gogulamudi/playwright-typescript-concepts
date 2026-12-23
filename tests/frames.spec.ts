import { test, expect, Locator } from "@playwright/test";


test("Frames demo", async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    //total number of frames prsent the page
    const frames = page.frames();
    console.log("No of frames: " + frames.length);

    //Approch1: using page.frame()
    /*const frame = await page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_1" });

    if (frame) {
        frame.locator("[name='mytext1']").fill("Hello");
        // await frame.fill("[name='mytext1']","Hello");
    } else {
        console.log("Frame is not available");
    }*/

    //Approch2 : sung frameLocator()
    const inputBox = page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
    await inputBox.fill("John");

});



test.only("Inner frame demo", async ({ page }) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });

    if(frame3){
    frame3.locator("[name='mytext3']").fill("Welcome");

    const childFrames=frame3.childFrames();
    console.log("Child Frames in side Frame3: "+childFrames.length); //only child frames exits

    const radio = childFrames[0].getByRole("radio", { name: "I am a human" });
    // const radio = childFrames[0].getByLabel("I am a human");
    await radio.check();
    await expect(radio).toBeChecked();


    }else{
        console.log("Frame3 is not found....");
    }

    await page.waitForTimeout(4000);

});