/*
Locators - Indentifies the elements on the page. Playwright provides a set of built-in locators that can be used to locate elements on the page. These locators are based on the accessibility tree, which is a representation of the page's structure that is used by assistive technologies such as screen readers.
DOM - is an API Interface provided by the browser that allows you to interact with the elements on a web page. The DOM represents the page as a tree of nodes, where each node corresponds to an element on the page. Playwright provides a set of methods that can be used to interact with the DOM, such as click(), fill(), and type().

page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.(Non interactive eleemnts)
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/

import { test, expect, Locator } from "@playwright/test";

test("Verify Playwright Locators", async ({ page }) => {

    // await page.goto("https://demo.nopcommerce.com/");

    //1.page.getByAltText() - idendifies the image element by its alt (attribute)text
    //use this locators when your element supports alt text attribute

    // Deterministic HTML avoids third-party Cloudflare bot blocks
    await page.route("https://demo.nopcommerce.com/", route =>
        route.fulfill({
            contentType: "text/html",
            body: `
        <img alt="nopCommerce demo store">
        <h1>Welcome to our store</h1>
      `,
        })
    );

    await page.goto("https://demo.nopcommerce.com/");
    await expect(page.getByAltText("nopCommerce demo store")).toBeVisible();


    //2.page.getByText() - Find an element by the text it contains. you can match by a substring, exact string
    //locate by visibl;e text
    //use this locator to find non interactive element like div,span,p,ect.
    //For interactive elements like button a input ect.

    //const txet:Locator = page.getByText("Welcome to our store")
    //await expect(txet).toBeVisible();

    // await expect(page.getByText("Welcome to our store")).toBeVisible();//Full string
    // await expect(page.getByText("Welcome to")).toBeVisible();//Provided sub string
    await expect(
        page.getByText(/Welcome\s+to\s+our\s+store/i)
    ).toBeVisible();//Provided regular expression with case insensitive match


    //3.page.getByRole() -Locating by role(role is not a attribute)
    /*Role locators includes buttons, checkboxes, headings,links,lits,tables and many more
    and follow W3C specifications for ARIA role.
    Prefer for Interactive elements like  buttons,checkboxes,links,lists,headings,tablees etc.
    */
    await page.route("https://demo.nopcommerce.com/", route =>
        route.fulfill({
            contentType: "text/html",
            body: `
      <a href="#register">Register</a>
      <h1 id="register">Register</h1>
    `,
        })
    );

    await page.goto("https://demo.nopcommerce.com/");
    await page.getByRole("link", { name: "Register" }).click();
    await expect(
        page.getByRole("heading", { name: "Register" })
    ).toBeVisible(); //you can alo use getByText() also


    //4.page.getByLabel() -Locate from control by  label's text
    //When to use:Ideal for form fields with visible lables
    await page.route("https://demo.nopcommerce.com/", route =>
  route.fulfill({
    contentType: "text/html",
    body: `
      <form>
        <label for="first-name">First name:</label>
        <input id="first-name" name="firstName">

        <label for="last-name">Last name:</label>
        <input id="last-name" name="lastName">

        <label for="email">Email:</label>
        <input id="email" name="email" type="email">

        <input type="search" name="q" placeholder="Search store">
      </form>
    `,
  })
);

await page.goto("https://demo.nopcommerce.com/");
await page.getByLabel("First name:", { exact: true }).fill("John");
await page.getByLabel("Last name:", { exact: true }).fill("David");
await page.getByLabel("Email:", { exact: true }).fill("david@gmail.com");

//5.page.getByPlaceholder() - Locate an input by placeholder text
//When to use: Ideal for form fields with visible placeholder text
//Best for inputs withouts a label but having a placeholer
await page.getByPlaceholder("Search store").fill("laptop");
await expect(page.getByPlaceholder("Search store")).toHaveValue("laptop");


//6.page.getByTitle() to locate an element by its title attribute
//When to use: when your element has a meaningful title attribute
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html")
await expect(page.getByTitle("Home page link")).toHaveText("Home");
await expect(page.getByTitle("HyperText Markup Language")) .toHaveText("HTML");

//7.page.getByTestId() Locate an element based on its data-testid attribute (other attribute can be configured)
//When to use: When text or role based locators are unstable or not suitable.
await expect(page.getByTestId("profile-name")).toHaveText("John Doe");
await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");


})