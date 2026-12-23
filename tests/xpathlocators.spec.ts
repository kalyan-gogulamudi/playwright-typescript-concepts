import { test, expect, Locator } from "@playwright/test";


test("Xpath demo in playwright", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    //1. Absolute xpath 
    const Logo: Locator = page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(Logo).toBeVisible();

    //1. Relative xpath 
    const relLogo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relLogo).toBeVisible();

    //3. contains() - open the Computers category because the home page has no computer products
    await page.goto("https://demowebshop.tricentis.com/search?q=computer");
    const products: Locator = page.locator("//a[contains(@href,'computer')]");
    const productCount = await products.count();
    console.log("Number of computer products found: " + productCount);
    expect(productCount).toBeGreaterThan(0);

    //console.log(await products.textContent()) //Error: strict mode violation: textContent is not supported on multiple elements. Use locator.nth(index).textContent() instead.

    console.log(await products.first().textContent());
    console.log(await products.last().textContent());
    if (productCount > 3) {
        console.log(await products.nth(3).textContent());
    }else{
        console.log("There are less than 4 products found.");
    }

    let productTitles:string[]=await products.allTextContents();

    for(let pt of productTitles){
        console.log("Product Title: " + pt);
    }

    //4. starts-with() - Locate elements whose attribute values start with a specific string
    const buildingProducts: Locator = page.locator("//a[starts-with(@href,'/build')]");
    const buildingProductCount = await buildingProducts.count();
    console.log("Number of building products found: " + buildingProductCount);
    expect(buildingProductCount).toBeGreaterThan(0);

  //text() - Locate elements based on their visible text content
  const regLink: Locator = page.locator("//a[text()='Register']");
  await expect(regLink).toBeVisible();  

  //last() - Locate the last element in a set of matching elements
  const lastProduct: Locator = page.locator("//div[@class='column follow-us'][last()]");
  await expect(lastProduct).toBeVisible();
  console.log("Last product title: " + await lastProduct.textContent());


  //position() - Locate elements based on their position in a set of matching elements
    const positionProduct: Locator = page.locator("//div[@class='product-grid']/div[@class='item-box'][position()=3]//div[@class='product-item']");
    await expect(positionProduct).toBeVisible();
    console.log("Position product title: " + await positionProduct.textContent());

})