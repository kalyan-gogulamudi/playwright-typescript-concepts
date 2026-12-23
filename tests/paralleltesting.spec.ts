import { test, expect } from "@playwright/test";


// test.describe.configure({mode:'serial'});
// test.describe.configure({mode:'parallel'});


test.describe('Group1', async () => {
    test("test1", async () => {
        console.log("This is test 1....");
    });


    test("test3", async () => {
        console.log("This is test 3....");
    });

    test("test4", async () => {
        console.log("This is test 4....");
    });


    test("test5", async () => {
        console.log("This is test 5....");
    });

});