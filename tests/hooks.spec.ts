import { test, expect } from "@playwright/test";


test.beforeAll("Before All",async()=>{
  console.log("This Before All..")
});


test.beforeEach("Before Each", async () => {
    console.log(" This is before each")
});

test.afterEach("Ater Each", async () => {
    console.log(" This is After each")
});

test("test1", async () => {
    console.log("This is test 1....");
});


test("test2", async () => {
    console.log("This is test 2....");
});


test("test3", async () => {
    console.log("This is test 3....");
});

test("test4", async () => {
    console.log("This is test 4....");
});
