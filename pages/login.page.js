import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;

    this.userNameInput = "#username";
    this.passWordInput = "#password";
    this.loginButton = "#submit";
    this.successMessage = ".has-text-align-center";
    this.errorMessage = "#error";
  }

  async openLoginPage() {
    await this.page.goto(
      "https://practicetestautomation.com/practice-test-login/",
      { waitUntil: "domcontentloaded" }
    );
  }

  async enterUserNamePass(username, password) {
    await this.page.fill(this.userNameInput, username ?? "");
    await this.page.fill(this.passWordInput, password ?? "");
  }

  async clickLogin() {
    await this.page.click(this.loginButton);
  }

  async verifyLoginSuccess() {
    // ✅ FIXED METHOD NAME
    await expect(this.page.locator(this.successMessage)).toBeVisible();
  }

  async verifyErrorMessage(expectedMessage) {
    await expect(this.page.locator(this.errorMessage))
      .toHaveText(expectedMessage);
  }
}