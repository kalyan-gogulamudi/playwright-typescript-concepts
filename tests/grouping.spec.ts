import { test, expect } from "@playwright/test";

test.describe('Group1', async () => {
    test("test1", async () => {
        console.log("This is test 1....");
    });


    test("test2", async () => {
        console.log("This is test 2....");
    });

});


test.describe('Group2', async () => {

    test("test3", async () => {
        console.log("This is test 3....");
    });

    test("test4", async () => {
        console.log("This is test 4....");
    });
});
