import { Page } from '@playwright/test'
import { LoginLocators } from '../locators/loginLocators'
import { BASE_URL } from '../utils/constants'

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(BASE_URL)
  }

  async login(username: string, password: string) {
    await this.page.fill(LoginLocators.usernameInput, username)
    await this.page.fill(LoginLocators.passwordInput, password)
    await this.page.click(LoginLocators.loginButton)
  }

  async getErrorMessage() {
    return await this.page.textContent(LoginLocators.errorMessage)
  }
}