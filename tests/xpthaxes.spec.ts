import { test, expect, Locator } from "@playwright/test";

test("Xpath axes demo", async ({ page }) => {


    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //1. self axes - seleect <td> element that contains "Germany" and then select the <td> element that contains "Germany" using self axes
    const germanyCell: Locator = page.locator("//td[text()='Germany']/self::td");
    await expect(germanyCell).toHaveText("Germany");

    //2. parent axes - select <td> element that contains "Germany" and then select the parent <tr> element using parent axes
    const parentRow: Locator = page.locator("//td[text()='Germany']/parent::tr");
    await expect(parentRow).toContainText("Maria Anders");
    await expect(parentRow).toContainText("Alfreds Futterkiste Maria Anders Germany");//working with multiple text content in a row
    console.log("Germany row text: " + await parentRow.textContent());


    //3. child axes - get all the <td> children of the second <tr> in the table
    const secondRowCells: Locator = page.locator("//table[@id='customers']/tbody/tr[2]/child::td");//returns mutiple elements(td's) in the second row
    console.log("Second row cell count: " + await secondRowCells.count());
    await expect(secondRowCells).toHaveCount(3);

    //4. ancestor axes - get ancestor <table> of the germany <td> element
    const ancestorTable: Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(ancestorTable).toHaveAttribute("id", "customers");
    console.log("Ancestor table ID: " + await ancestorTable.getAttribute("id"));


    //5. descendant axes - get all the <td> elements under the table
    const descendantCells: Locator = page.locator("//table[@id='customers']/descendant::td");
    console.log("Descendant cell count: " + await descendantCells.count());
    await expect(descendantCells).toHaveCount(18);

    //6. following axes - get all the <td> elements that follow the germany <td> element
    const followingCells: Locator = page.locator("//td[text()='Germany']/following::td");
    console.log("Following cell count: " + await followingCells.count());
    await expect(followingCells).toHaveCount(35);
    await expect(followingCells.first()).toHaveText("Centro comercial Moctezuma");

    //7. following-sibling axes - get all the <td> elements that are siblings of the germany <td> element
    /*const followingSiblingCells: Locator = page.locator("//td[text()='Germany']/following-sibling::td");
    console.log("Following sibling cell count: " + await followingSiblingCells.count());
    await expect(followingSiblingCells).toHaveCount(0);
    */

    const followingSiblingCells: Locator = page.locator("//td[text()='Maria Anders']/following-sibling::td");
    console.log("Following sibling cell count: " + await followingSiblingCells.count());
    await expect(followingSiblingCells).toHaveCount(1);

    //8. preceding axes - get all the <td> elements that precede the germany <td> element
    /*const precedingCells: Locator = page.locator("//td[text()='Germany']/preceding::td");
    console.log("Preceding cell count: " + await precedingCells.count());
    await expect(precedingCells).toHaveCount(2);
    await expect(precedingCells.first()).toHaveText("Alfreds Futterkiste");
    */

    const precedingCells: Locator = page.locator("//td[text()='Centro comercial Moctezuma']/preceding::td[1]");
    console.log("Preceding cell count: " + await precedingCells.count());
    await expect(precedingCells).toHaveCount(1);
    await expect(precedingCells).toHaveText("Germany");

    //9. preceding-sibling axes - get all the <td> elements that are siblings of the germany <td> element
    const precedingSiblingCells: Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
    console.log("Preceding sibling cell count: " + await precedingSiblingCells.count());
    await expect(precedingSiblingCells).toHaveCount(2);
    await expect(precedingSiblingCells.first()).toHaveText("Alfreds Futterkiste");
    await expect(precedingSiblingCells.last()).toHaveText("Maria Anders");

});