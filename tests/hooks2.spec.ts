import { test, expect, Page } from "@playwright/test";


/*
Open app  ->before ALL
 
Login   -->beforeEach()
   Find products
Logout -->afterEach()

login
  add product to cart
logout 

close app --afterAll()


*/

let page: Page;

test.beforeAll("Open app", async ({ browser }) => {

    page = await browser.newPage();

    await page.goto("https://www.demoblaze.com/index.html");

});

test.afterAll("Closing app", async ({ }) => {

    await page.close();

});

test.beforeEach("Login", async () => {

    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("demo");
    await page.locator("#loginpassword").fill("demo");
    await page.locator("button[onclick='logIn()']").click();

    await page.waitForTimeout(2000);


});

test.afterEach("Logout", async () => {

    await page.locator("#logout2").click();

});



test.describe("Group1", async () => {
    test("Find No of products", async () => {
        const products = page.locator("#tbodyid .hrefch");
        const count = await products.count();
        console.log("Number of products :", count);
        await expect(count).toBeGreaterThan(0);
    });

    test("Add Product to cart", async () => {
        await page.goto("https://www.demoblaze.com/index.html");

        const product = page.getByRole("link", { name: "Samsung galaxy s6" });
        await product.waitFor();
        await product.click();

        page.once("dialog", async (dialog) => {
            await expect(dialog.message()).toContain("Product added");
            await dialog.accept();
        });

        await page.locator("a.btn-success").click();
    });

});
