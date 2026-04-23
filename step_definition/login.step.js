import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../pages/login.page.js";

Given("user on login page", async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.openLoginPage();
});

/* Positive login */
When("enter the login username and password", async function () {
  await this.loginPage.enterUserNamePass("student", "Password123");
});

/* ✅ FIX HERE: no quotes in expression */
When(
  "user enters {string} and {string}",
  async function (username, password) {
    await this.loginPage.enterUserNamePass(username, password);
  }
);

When("user click on login button", async function () {
  await this.loginPage.clickLogin();
});

Then("user able to see the successfull login message", async function () {
  await this.loginPage.verifyLoginSuccess();
});

/* ✅ FIX HERE: no quotes in expression */
Then(
  "user should see error message {string}",
  async function (errorMessage) {
    await this.loginPage.verifyErrorMessage(errorMessage);
  }
);
