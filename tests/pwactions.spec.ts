import { test, expect, Locator } from "@playwright/test";


//Test input/ Text Box/Input box
//Radio button

test("PW actions demo", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const nameField: Locator = page.locator("#name");
    await expect(nameField).toBeVisible();
    await expect(nameField).toBeEnabled();
    const maxLength: string | null = await nameField.getAttribute("maxlength");
    console.log("Max length of name field: " + maxLength);
    expect(maxLength).toBe("15");

    await nameField.fill("John");
    // const textContent = await nameField.textContent();//returns empty string for input field.
    // console.log("Text content of name field: " + textContent);
    await expect(nameField).toHaveValue("John");

    const enterValue = await nameField.inputValue();
    console.log("Input value of name field: " + enterValue);
    expect(enterValue).toBe("John");

});

//Radio buttons
test("PW actions demo - Radio button", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadio: Locator = page.locator("#male");
    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();

    expect(await maleRadio.isChecked()).toBe(false);

    await maleRadio.check(); //select radio buttoon

    expect(await maleRadio.isChecked()).toBe(true);
    await expect(maleRadio).toBeChecked(); // preferable



    await page.waitForTimeout(3000);
});

//check box
test.only("PW actions demo - Check Box", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    //1. select specific checkbox (Sunday)using label
    const sundayCheckBox: Locator = page.getByLabel("Sunday");
    await sundayCheckBox.check();
    await expect(sundayCheckBox).toBeChecked();

    //2 . Select all the check boxes and assert each is checked
    const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkBoxes: Locator[] = days.map(index => page.getByLabel(index));
    expect(checkBoxes.length).toBe(7);


    //3. Select all checkboxes and assert each is checked
    for (const checkbox of checkBoxes) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    await page.waitForTimeout(2000);


    //4. Uncheck last 3 check boxes and assert
    for (const checkbox of checkBoxes.slice(-3)) {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.waitForTimeout(2000);

    //5. Toggle checkboxes :if checked ,unchecked; if unchecked ,check.Assert state flipped
  /*  for (const checkbox of checkBoxes) {

        if (await checkbox.isChecked) {
            //only if unchecked
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        } else {
            //only if not checked
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }*/


    //7. Randomely select check boxes-select checklboxes by index(1,3,6) and assert
   /* const indexes: number[] = [1, 3, 6];

    for (const i of indexes) {
        await checkBoxes[i].check();
        await expect(checkBoxes[i]).toBeAttached();

    }*/

    //8. Select the checkbox based on the Label(Friday)
    const weekName: string = "Friday";
    for (const label of days) {
        if (label.toLocaleLowerCase === weekName.toLocaleLowerCase) {
            const checkbox = page.getByLabel(label);
            checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }

    await page.waitForTimeout(3000);
});