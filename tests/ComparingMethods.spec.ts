import { test, expect, Locator } from "@playwright/test";

test("Comparing methods", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");
    const products: Locator = page.locator('.product-title');//6

    /* //1. innerText() Vs textContent()
     //console.log(await products.nth(1).innerText()); //14.1-inch Laptop
     //console.log(await products.nth(1).textContent());//            14.1-inch Laptop
     const count: number = await products.count();
     for (let i = 0; i < count; i++) {
     //   console.log(await products.nth(i).innerText());// it extract the pain text and eliminates white spaces => innerText()
     //innerText() returns string
 
     // const productName:string|null= await products.nth(1).textContent();
     // console.log(productName);
 
     const productName:string|null= await products.nth(1).textContent();
     console.log(productName?.trim());
     }*/

    //2. allInnerText() Vs allTextContent()
    /*console.log("*********Compare allInnerText() Vs allTextContent()***********");
    // const productNames:string[]=await products.allInnerTexts();
    // console.log(" producr Names captured by allInnertext(): "+productNames)

    const productNames:string[]=await products.allTextContents();
    console.log(" producr Names captured by allInnertext(): "+productNames)

    const productNamesTriggered=productNames.map(text=>text.trim());
    console.log("Product names after trim: "+productNamesTriggered)*/

    //3. all()
    const prodcutLocators: Locator[] = await products.all();
    console.log(prodcutLocators);
    console.log(await prodcutLocators[1].innerText());
    // for of loop
    /* for(let prod of prodcutLocators){
         console.log(await prod.innerText());
     }*/

    for (let i in prodcutLocators) {
     console.log(await prodcutLocators[i].innerText());
     
    }



});